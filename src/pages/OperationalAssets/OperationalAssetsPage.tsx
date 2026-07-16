import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import type { Team, Vehicle, Shelter, Hospital, Equipment, Personnel } from '../../types';
import {
  getTeams,
  getVehicles,
  getShelters,
  getHospitals,
  getEquipment,
  getPersonnel,
  searchTeams,
  searchVehicles,
  searchShelters,
  searchHospitals,
  searchEquipment,
  searchPersonnel,
  sortTeamsByReadiness,
  sortTeamsByEta,
  sortSheltersByCapacity,
  dispatchTeam as serviceDispatchTeam,
  getTeamById,
  subscribeToDataChanges,
} from '../../services/resourceService';

import { OperationalAssetsHeader } from './components/OperationalAssetsHeader';
import { AssetsSummaryRow } from './components/AssetsSummaryRow';
import { AssetsTabsAndFilters, type AssetTabType } from './components/AssetsTabsAndFilters';
import { TeamCardsGrid } from './components/TeamCardsGrid';
import { VehicleCardsGrid } from './components/VehicleCardsGrid';
import { ShelterCardsGrid } from './components/ShelterCardsGrid';
import { HospitalCardsGrid } from './components/HospitalCardsGrid';
import { EquipmentCardsGrid } from './components/EquipmentCardsGrid';
import { PersonnelCardsGrid } from './components/PersonnelCardsGrid';
import { AssetDetailsSlideOver } from './components/AssetDetailsSlideOver';
import { SimulationToast } from './components/SimulationToast';

export const OperationalAssetsPage: React.FC = () => {
  const location = useLocation();

  // Navigation / UI States
  const [activeTab, setActiveTab] = useState<AssetTabType>('teams');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('Readiness');

  // Slide-over & Selected Asset State
  const [selectedAsset, setSelectedAsset] = useState<Team | Vehicle | Shelter | Hospital | Equipment | Personnel | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState<boolean>(false);

  // Simulation Feedback & Re-render trigger
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState<number>(0);

  useEffect(() => {
    const unsubscribe = subscribeToDataChanges(() => setRefreshTrigger((t) => t + 1));
    const handleEvent = () => setRefreshTrigger((t) => t + 1);
    window.addEventListener('rescuelens-data-change', handleEvent);
    return () => {
      unsubscribe();
      window.removeEventListener('rescuelens-data-change', handleEvent);
    };
  }, []);

  // ============================================================================
  // FUTURE-READY ARCHITECTURE: Inspect navigation state from AI Commander
  // ============================================================================
  useEffect(() => {
    const state = location.state as { highlightTeam?: string; openDetails?: string } | null;
    const teamIdToHighlight = state?.highlightTeam || state?.openDetails;

    if (teamIdToHighlight) {
      const targetTeam = getTeamById(teamIdToHighlight);
      if (targetTeam) {
        setActiveTab('teams');
        setSelectedAsset(targetTeam);
        setIsDetailsOpen(true);
      }
    }
  }, [location.state]);

  // Handle Tab Switch (Reset filters cleanly)
  const handleTabChange = (newTab: AssetTabType) => {
    setActiveTab(newTab);
    setStatusFilter('All');
    setSearchQuery('');
    if (newTab === 'shelters') setSortBy('Capacity');
    else setSortBy('Readiness');
  };

  // ============================================================================
  // RESOURCE SERVICE DATA CONSUMPTION (Filtered & Sorted in memory)
  // ============================================================================
  const displayedAssets = useMemo(() => {
    // 1. Teams
    if (activeTab === 'teams') {
      let results: Team[] = searchQuery ? searchTeams(searchQuery) : getTeams();
      if (statusFilter !== 'All') {
        results = results.filter((t) => t.status === statusFilter);
      }
      if (sortBy === 'Readiness') {
        results = sortTeamsByReadiness();
        if (statusFilter !== 'All') results = results.filter((t) => t.status === statusFilter);
      } else if (sortBy === 'ETA') {
        results = sortTeamsByEta();
        if (statusFilter !== 'All') results = results.filter((t) => t.status === statusFilter);
      } else if (sortBy === 'Name') {
        results = [...results].sort((a, b) => a.name.localeCompare(b.name));
      } else if (sortBy === 'Members') {
        results = [...results].sort((a, b) => b.members.length - a.members.length);
      }
      return results;
    }

    // 2. Vehicles
    if (activeTab === 'vehicles') {
      let results: Vehicle[] = searchQuery ? searchVehicles(searchQuery) : getVehicles();
      if (statusFilter !== 'All') {
        results = results.filter((v) => v.status === statusFilter);
      }
      return results;
    }

    // 3. Shelters
    if (activeTab === 'shelters') {
      let results: Shelter[] = searchQuery ? searchShelters(searchQuery) : getShelters();
      if (statusFilter !== 'All') {
        results = results.filter((s) => s.status === statusFilter);
      }
      if (sortBy === 'Capacity') {
        results = sortSheltersByCapacity();
      }
      return results;
    }

    // 4. Hospitals
    if (activeTab === 'hospitals') {
      let results: Hospital[] = searchQuery ? searchHospitals(searchQuery) : getHospitals();
      if (statusFilter !== 'All') {
        results = results.filter((h) => h.emergencyStatus === statusFilter);
      }
      return results;
    }

    // 5. Equipment
    if (activeTab === 'equipment') {
      let results: Equipment[] = searchQuery ? searchEquipment(searchQuery) : getEquipment();
      if (statusFilter !== 'All') {
        results = results.filter((e) => e.availability === statusFilter);
      }
      return results;
    }

    // 6. Personnel
    if (activeTab === 'personnel') {
      let results: Personnel[] = searchQuery ? searchPersonnel(searchQuery) : getPersonnel();
      if (statusFilter !== 'All') {
        results = results.filter((p) => p.status === statusFilter);
      }
      return results;
    }

    return [];
  }, [activeTab, searchQuery, statusFilter, sortBy, refreshTrigger]);

  // ============================================================================
  // SIMULATION DISPATCH & MAP ACTIONS
  // ============================================================================
  const handleDispatchTeam = useCallback((team: Team) => {
    const updated = serviceDispatchTeam(team.id);
    if (updated) {
      setRefreshTrigger((prev) => prev + 1);
      if (selectedAsset && 'readiness' in selectedAsset && selectedAsset.id === team.id) {
        setSelectedAsset(updated);
      }
      setToastMessage(`Simulation Mode: ${team.name} dispatched successfully. ETA: 12 mins.`);
    }
  }, [selectedAsset]);

  const handleLocateOnMap = useCallback((team: Team) => {
    setToastMessage(`Simulation Mode: Prepared Map Architecture for ${team.name} at (${team.coordinates.lat.toFixed(3)}, ${team.coordinates.lng.toFixed(3)}).`);
  }, []);

  return (
    <div className="w-full max-w-[1920px] mx-auto flex flex-col gap-6 select-none relative pb-12">
      {/* Page Header */}
      <OperationalAssetsHeader />

      {/* Summary KPI Cards */}
      <AssetsSummaryRow key={`summary-${refreshTrigger}`} />

      {/* Navigation Tabs, Search Bar & Filters */}
      <AssetsTabsAndFilters
        activeTab={activeTab}
        onTabChange={handleTabChange}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
        resultsCount={displayedAssets.length}
      />

      {/* Tab Specific Content Grids with Framer Motion transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="w-full"
        >
          {activeTab === 'teams' && (
            <TeamCardsGrid
              teams={displayedAssets as Team[]}
              onSelectTeam={(team) => {
                setSelectedAsset(team);
                setIsDetailsOpen(true);
              }}
              onDispatchTeam={handleDispatchTeam}
              onLocateOnMap={handleLocateOnMap}
            />
          )}

          {activeTab === 'vehicles' && (
            <VehicleCardsGrid
              vehicles={displayedAssets as Vehicle[]}
              onSelectVehicle={(vehicle) => {
                setSelectedAsset(vehicle);
                setIsDetailsOpen(true);
              }}
            />
          )}

          {activeTab === 'shelters' && (
            <ShelterCardsGrid
              shelters={displayedAssets as Shelter[]}
              onSelectShelter={(shelter) => {
                setSelectedAsset(shelter);
                setIsDetailsOpen(true);
              }}
            />
          )}

          {activeTab === 'hospitals' && (
            <HospitalCardsGrid
              hospitals={displayedAssets as Hospital[]}
              onSelectHospital={(hospital) => {
                setSelectedAsset(hospital);
                setIsDetailsOpen(true);
              }}
            />
          )}

          {activeTab === 'equipment' && (
            <EquipmentCardsGrid
              equipmentList={displayedAssets as Equipment[]}
              onSelectEquipment={(eq) => {
                setSelectedAsset(eq);
                setIsDetailsOpen(true);
              }}
            />
          )}

          {activeTab === 'personnel' && (
            <PersonnelCardsGrid
              personnelList={displayedAssets as Personnel[]}
              onSelectPersonnel={(pers) => {
                setSelectedAsset(pers);
                setIsDetailsOpen(true);
              }}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Right-Side Slide-Over Drawer (`View Details`) */}
      <AssetDetailsSlideOver
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        selectedAsset={selectedAsset}
        assetType={activeTab}
        onDispatchTeam={handleDispatchTeam}
      />

      {/* Floating Simulation Toast Notification */}
      <SimulationToast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />
    </div>
  );
};
export default OperationalAssetsPage;
