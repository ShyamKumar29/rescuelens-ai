import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Truck,
  Package,
  Users,
  Clock,
  ShieldAlert,
  Home,
  Activity,
  UserCheck,
  Phone,
  CheckCircle2,
  AlertTriangle,
  MapPin,
  Radio,
  Award,
  History,
  Info,
} from 'lucide-react';
import type { Team, Vehicle, Shelter, Hospital, Equipment, Personnel } from '../../../types';
import {
  getRelatedAssetsForTeam,
  getTeamById,
  getVehicleById,
  getMissionById,
  getIncidentById,
} from '../../../services/resourceService';

interface AssetDetailsSlideOverProps {
  isOpen: boolean;
  onClose: () => void;
  selectedAsset: Team | Vehicle | Shelter | Hospital | Equipment | Personnel | null;
  assetType: 'teams' | 'vehicles' | 'shelters' | 'hospitals' | 'equipment' | 'personnel';
  onDispatchTeam: (team: Team) => void;
}

export const AssetDetailsSlideOver: React.FC<AssetDetailsSlideOverProps> = ({
  isOpen,
  onClose,
  selectedAsset,
  assetType,
  onDispatchTeam,
}) => {
  if (!selectedAsset || !isOpen) return null;

  // Type Guards & Subgraph Resolution
  const isTeam = (asset: any): asset is Team => assetType === 'teams' || ('members' in asset && 'readiness' in asset);
  const isVehicle = (asset: any): asset is Vehicle => assetType === 'vehicles' || 'callsign' in asset;
  const isShelter = (asset: any): asset is Shelter => assetType === 'shelters' || 'availableBeds' in asset;
  const isHospital = (asset: any): asset is Hospital => assetType === 'hospitals' || 'traumaCapability' in asset;
  const isEquipment = (asset: any): asset is Equipment => assetType === 'equipment' || 'serialNumber' in asset;
  const isPersonnel = (asset: any): asset is Personnel => assetType === 'personnel' || ('role' in asset && 'firstName' in asset);

  // If a Team is selected, resolve its entire interconnected EOC graph
  const relatedGraph = isTeam(selectedAsset) ? getRelatedAssetsForTeam(selectedAsset.id) : null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden select-none">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#111827]/40 backdrop-blur-2xs transition-opacity cursor-pointer"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          {/* Slide-Over Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 350 }}
            className="w-screen max-w-[620px] bg-[#FFFFFF] shadow-2xl border-l border-[#E5E7EB] flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-[#FFFFFF] border-b border-[#E5E7EB] flex items-center justify-between sticky top-0 z-20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#111827] text-white flex items-center justify-center shadow-xs">
                  {isTeam(selectedAsset) && <Users className="w-5 h-5" />}
                  {isVehicle(selectedAsset) && <Truck className="w-5 h-5" />}
                  {isShelter(selectedAsset) && <Home className="w-5 h-5" />}
                  {isHospital(selectedAsset) && <Activity className="w-5 h-5" />}
                  {isEquipment(selectedAsset) && <Package className="w-5 h-5" />}
                  {isPersonnel(selectedAsset) && <UserCheck className="w-5 h-5" />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-[#111827] tracking-tight">
                      {'name' in selectedAsset
                        ? selectedAsset.name
                        : `${(selectedAsset as Personnel).firstName} ${(selectedAsset as Personnel).lastName}`}
                    </h2>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-[#F3F4F6] text-[#6B7280]">
                      {selectedAsset.id}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#6B7280]">
                    {'type' in selectedAsset ? selectedAsset.type : 'role' in selectedAsset ? selectedAsset.role : 'Operational Asset'}
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-8 h-8 rounded-xl text-[#6B7280] hover:text-[#111827] hover:bg-[#F3F4F6] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body Content */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 text-left">
              {/* ========================================================= */}
              {/* 1. TEAM SUBGRAPH DETAILS */}
              {/* ========================================================= */}
              {isTeam(selectedAsset) && relatedGraph && (
                <>
                  {/* Team Overview & Readiness Banner */}
                  <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-5 flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                          selectedAsset.status === 'Available' || selectedAsset.status === 'Staged'
                            ? 'bg-[#ECFDF5] text-[#10B981]'
                            : selectedAsset.status === 'En Route'
                            ? 'bg-[#FEF3C7] text-[#D97706]'
                            : 'bg-[#FEE2E2] text-[#EF4444]'
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
                        Status: {selectedAsset.status}
                      </span>

                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#111827]">
                        <Clock className="w-3.5 h-3.5 text-[#6B7280]" />
                        ETA: {selectedAsset.estimatedArrival || 'Staged / On Scene - Immediate'}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#6B7280]">Operational Readiness</span>
                        <span className="font-bold text-[#111827]">{selectedAsset.readiness}% Operational</span>
                      </div>
                      <div className="w-full h-2 bg-[#E5E7EB] rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            selectedAsset.readiness >= 95 ? 'bg-[#10B981]' : 'bg-[#3B82F6]'
                          }`}
                          style={{ width: `${selectedAsset.readiness}%` }}
                        />
                      </div>
                    </div>

                    {/* Overview & Staging Notes */}
                    <div className="text-xs text-[#4B5563] bg-white p-3 rounded-xl border border-[#E5E7EB]/60">
                      <div className="font-bold text-[#111827] mb-1 flex items-center gap-1.5">
                        <Info className="w-3.5 h-3.5 text-[#3B82F6]" />
                        Team Overview & Staging
                      </div>
                      <p className="italic">
                        "{selectedAsset.notes || 'Fully staffed taskforce staged at Central EOC Headquarters. Ready for immediate deployment across active incident sectors.'}"
                      </p>
                    </div>

                    {/* Location & Communication Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-[#E5E7EB]">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[11px] font-bold text-[#6B7280] flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#6B7280]" /> Base Location
                        </span>
                        <span className="text-xs font-bold text-[#111827]">{selectedAsset.baseLocation}</span>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[11px] font-bold text-[#6B7280] flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#3B82F6]" /> Current Location
                        </span>
                        <span className="text-xs font-bold text-[#111827]">
                          {relatedGraph.mission
                            ? relatedGraph.mission.destinationLocation
                            : `${selectedAsset.baseLocation} (Lat: ${selectedAsset.coordinates.lat.toFixed(3)}, Lng: ${selectedAsset.coordinates.lng.toFixed(3)})`}
                        </span>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[11px] font-bold text-[#6B7280] flex items-center gap-1">
                          <Radio className="w-3 h-3 text-[#10B981]" /> Communication Channel
                        </span>
                        <span className="text-xs font-mono font-bold text-[#111827]">
                          {selectedAsset.communicationChannel || 'VHF CH-04 • TAC-BLUE (Encrypted)'}
                        </span>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[11px] font-bold text-[#6B7280] flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#D97706]" /> Last Update Timestamp
                        </span>
                        <span className="text-xs font-bold text-[#111827]">{selectedAsset.lastUpdated}</span>
                      </div>
                    </div>
                  </div>

                  {/* Connected Mission Assignment */}
                  <div className="flex flex-col gap-2.5">
                    <span className="text-xs font-bold text-[#111827] uppercase tracking-wider flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4 text-[#3B82F6]" />
                      Mission Assignment
                    </span>
                    {relatedGraph.mission ? (
                      <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl p-4 flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-[#1E3A8A]">
                            {relatedGraph.mission.title}
                          </span>
                          <span className="px-2 py-0.5 bg-[#1D4ED8] text-white text-[10px] font-bold rounded-md">
                            {relatedGraph.mission.priority} Priority
                          </span>
                        </div>
                        <div className="text-xs text-[#1E40AF]">
                          <strong>Destination:</strong> {relatedGraph.mission.destinationLocation}
                        </div>
                        <div className="flex flex-col gap-1.5 pt-2 border-t border-[#BFDBFE]/80">
                          <span className="text-[11px] font-bold text-[#1E3A8A]">Objectives Checklist:</span>
                          {relatedGraph.mission.objectives.map((obj, i) => (
                            <div key={i} className="text-xs text-[#1E40AF] flex items-start gap-1.5">
                              <span>•</span>
                              <span>{obj}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-4 text-xs font-medium text-[#6B7280] flex flex-col gap-1.5">
                        <div className="font-bold text-[#111827]">No active mission assigned.</div>
                        <div>Currently staged at Central EOC Headquarters. Ready for immediate deployment to critical sectors.</div>
                      </div>
                    )}
                  </div>

                  {/* Connected Incident Card */}
                  <div className="flex flex-col gap-2.5">
                    <span className="text-xs font-bold text-[#111827] uppercase tracking-wider flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-[#EF4444]" />
                      Assigned Incident
                    </span>
                    {relatedGraph.incident ? (
                      <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-2xl p-4 flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-[#991B1B]">
                            {relatedGraph.incident.title}
                          </span>
                          <span className="text-xs font-extrabold text-[#DC2626]">
                            Severity {relatedGraph.incident.severityLevel}/5
                          </span>
                        </div>
                        <p className="text-xs text-[#7F1D1D]">
                          {relatedGraph.incident.description}
                        </p>
                      </div>
                    ) : (
                      <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-4 text-xs font-medium text-[#6B7280] flex flex-col gap-1">
                        <div className="font-bold text-[#111827]">No active incident assigned.</div>
                        <div>Operating from headquarters as primary strategic contingency reserve.</div>
                      </div>
                    )}
                  </div>

                  {/* Assigned Vehicle */}
                  <div className="flex flex-col gap-2.5">
                    <span className="text-xs font-bold text-[#111827] uppercase tracking-wider flex items-center gap-1.5">
                      <Truck className="w-4 h-4 text-[#10B981]" />
                      Assigned Vehicle Unit
                    </span>
                    {relatedGraph.vehicle ? (
                      <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-4 flex items-center justify-between">
                        <div>
                          <div className="font-bold text-sm text-[#111827]">
                            {relatedGraph.vehicle.name} <span className="text-xs font-normal text-[#6B7280]">({relatedGraph.vehicle.callsign})</span>
                          </div>
                          <div className="text-xs text-[#6B7280]">
                            {relatedGraph.vehicle.type} • Fuel/Battery: {relatedGraph.vehicle.fuelLevel}% • {relatedGraph.vehicle.location}
                          </div>
                        </div>
                        <span className="px-2.5 py-1 bg-white border border-[#E5E7EB] text-[#111827] font-bold text-xs rounded-xl shadow-2xs">
                          {relatedGraph.vehicle.status}
                        </span>
                      </div>
                    ) : (
                      <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-4 text-xs font-medium text-[#6B7280] flex flex-col gap-1">
                        <div className="font-bold text-[#111827]">No vehicle currently assigned.</div>
                        <div>Awaiting dispatch from EOC Headquarters motor pool pool.</div>
                      </div>
                    )}
                  </div>

                  {/* Assigned Equipment List */}
                  <div className="flex flex-col gap-2.5">
                    <span className="text-xs font-bold text-[#111827] uppercase tracking-wider flex items-center gap-1.5">
                      <Package className="w-4 h-4 text-[#8B5CF6]" />
                      Assigned Equipment ({relatedGraph.equipmentList.length})
                    </span>
                    {relatedGraph.equipmentList.length > 0 ? (
                      <div className="grid grid-cols-1 gap-2">
                        {relatedGraph.equipmentList.map((eq) => (
                          <div
                            key={eq.id}
                            className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-3 flex items-center justify-between text-xs"
                          >
                            <div>
                              <span className="font-bold text-[#111827]">{eq.name}</span>
                              <span className="text-[#6B7280] ml-2 font-mono">({eq.serialNumber})</span>
                            </div>
                            <span className="px-2 py-0.5 bg-white border border-[#E5E7EB] rounded-md text-[10px] font-bold text-[#374151]">
                              {eq.condition}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-4 text-xs font-medium text-[#6B7280] flex flex-col gap-1">
                        <div className="font-bold text-[#111827]">No specialized equipment currently assigned.</div>
                        <div>Team equipped with standard personal protective equipment (PPE) and field medical packs.</div>
                      </div>
                    )}
                  </div>

                  {/* Personnel Roster */}
                  <div className="flex flex-col gap-2.5">
                    <span className="text-xs font-bold text-[#111827] uppercase tracking-wider flex items-center gap-1.5">
                      <UserCheck className="w-4 h-4 text-[#06B6D4]" />
                      Personnel Roster ({relatedGraph.personnelList.length})
                    </span>
                    {relatedGraph.personnelList.length > 0 ? (
                      <div className="grid grid-cols-1 gap-2.5">
                        {relatedGraph.personnelList.map((pers) => (
                          <div
                            key={pers.id}
                            className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-3.5 flex items-center justify-between text-xs"
                          >
                            <div>
                              <div className="font-bold text-[#111827]">
                                {pers.firstName} {pers.lastName}{' '}
                                <span className="text-[11px] font-normal text-[#6B7280]">({pers.role})</span>
                              </div>
                              <div className="text-[11px] text-[#6B7280]">{pers.rankOrTitle}</div>
                            </div>
                            <div className="flex items-center gap-1 text-[11px] font-semibold text-[#374151] bg-white px-2.5 py-1 rounded-lg border border-[#E5E7EB]">
                              <Phone className="w-3 h-3 text-[#6B7280]" />
                              {pers.contactNumber}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-4 text-xs font-medium text-[#6B7280] flex flex-col gap-1">
                        <div className="font-bold text-[#111827]">No personnel members assigned.</div>
                        <div>Awaiting personnel allocation from EOC Reserve Roster.</div>
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* ========================================================= */}
              {/* 2. PERSONNEL DETAILS PANEL */}
              {/* ========================================================= */}
              {isPersonnel(selectedAsset) && (() => {
                const pers = selectedAsset;
                const assignedTeam = pers.assignedTeamId ? getTeamById(pers.assignedTeamId) : null;
                const assignedVehicle = pers.assignedVehicleId
                  ? getVehicleById(pers.assignedVehicleId)
                  : assignedTeam && assignedTeam.assignedVehicleId
                  ? getVehicleById(assignedTeam.assignedVehicleId)
                  : null;
                const assignedMission = pers.assignedMissionId
                  ? getMissionById(pers.assignedMissionId)
                  : assignedTeam && assignedTeam.currentMissionId
                  ? getMissionById(assignedTeam.currentMissionId)
                  : null;
                const assignedIncident = pers.assignedIncidentId
                  ? getIncidentById(pers.assignedIncidentId)
                  : assignedTeam && assignedTeam.assignedIncidentId
                  ? getIncidentById(assignedTeam.assignedIncidentId)
                  : null;

                const badgeId = pers.badgeId || `BADGE-${pers.id.replace('PERS-', '90')}`;
                const expLevel = pers.experienceLevel || `${pers.experienceYears || 8} Years Field Veterans Service`;
                const certList = pers.certifications || [
                  pers.medicalCertification || 'National Emergency Responder Level II',
                  'FEMA ICS-200 / ICS-300 Certified',
                  'Hazmat Operations & Field Safety',
                ];
                const emergencyContactInfo = pers.emergencyContact || 'EOC Command HR Department • +1-555-0100 (Ext. 411)';
                const currentLocationStr = pers.currentLocation || (assignedTeam ? assignedTeam.baseLocation : 'Central EOC Base Headquarters • Staging Post');
                const lastActivityStr = pers.lastActivity || 'Completed operational shift check-in and gear inspection 10 mins ago';
                const deploymentHist = pers.deploymentHistory || [
                  { missionTitle: '2025 Regional Flood Contingency', date: 'Oct 2025', roleOrOutcome: 'Sector Lead • Flawless Evacuation' },
                  { missionTitle: '2024 Wildland Ridge Defense', date: 'Jul 2024', roleOrOutcome: 'Field Specialist • 100% Containment' },
                ];
                const readinessScore = pers.readiness || 98;

                return (
                  <div className="flex flex-col gap-6">
                    {/* Personnel Status & Readiness Banner */}
                    <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-5 flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                            pers.status === 'On Duty'
                              ? 'bg-[#ECFDF5] text-[#10B981]'
                              : pers.status === 'Deployed'
                              ? 'bg-[#FEF3C7] text-[#D97706]'
                              : 'bg-[#EFF6FF] text-[#3B82F6]'
                          }`}
                        >
                          <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
                          Status: {pers.status} ({pers.availability})
                        </span>

                        <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E5E7EB] text-xs font-mono font-bold text-[#374151]">
                          ID: {badgeId}
                        </span>
                      </div>

                      <div className="flex flex-col gap-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-[#6B7280]">Personnel Readiness Telemetry</span>
                          <span className="font-bold text-[#111827]">{readinessScore}% Operational</span>
                        </div>
                        <div className="w-full h-2 bg-[#E5E7EB] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#10B981] rounded-full"
                            style={{ width: `${readinessScore}%` }}
                          />
                        </div>
                      </div>

                      {/* Core Profile Info */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-[#E5E7EB] text-xs">
                        <div>
                          <span className="font-semibold text-[#6B7280] block">Full Name & Role:</span>
                          <span className="font-bold text-[#111827]">
                            {pers.firstName} {pers.lastName} ({pers.role})
                          </span>
                        </div>
                        <div>
                          <span className="font-semibold text-[#6B7280] block">Rank / Official Title:</span>
                          <span className="font-bold text-[#111827]">{pers.rankOrTitle}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-[#6B7280] block">Current Shift:</span>
                          <span className="font-bold text-[#111827]">{pers.currentShift}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-[#6B7280] block">Field Experience:</span>
                          <span className="font-bold text-[#111827]">{expLevel}</span>
                        </div>
                      </div>
                    </div>

                    {/* Assigned Operational Unit (Team, Vehicle, Mission, Incident) */}
                    <div className="flex flex-col gap-2.5">
                      <span className="text-xs font-bold text-[#111827] uppercase tracking-wider flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-[#3B82F6]" />
                        Assigned Operational Unit & Deployments
                      </span>

                      <div className="bg-white border border-[#E5E7EB] rounded-2xl p-4 flex flex-col gap-3 text-xs">
                        {/* Assigned Team */}
                        <div className="flex items-center justify-between pb-2 border-b border-[#F3F4F6]">
                          <span className="font-semibold text-[#6B7280]">Assigned Team:</span>
                          {assignedTeam ? (
                            <span className="font-bold text-[#111827] bg-[#F3F4F6] px-2.5 py-1 rounded-lg">
                              {assignedTeam.name} ({assignedTeam.type})
                            </span>
                          ) : (
                            <span className="font-medium text-[#6B7280] italic">Unassigned Pool • Operating from headquarters</span>
                          )}
                        </div>

                        {/* Assigned Vehicle */}
                        <div className="flex items-center justify-between pb-2 border-b border-[#F3F4F6]">
                          <span className="font-semibold text-[#6B7280]">Assigned Vehicle:</span>
                          {assignedVehicle ? (
                            <span className="font-bold text-[#111827]">
                              {assignedVehicle.name} ({assignedVehicle.callsign})
                            </span>
                          ) : (
                            <span className="font-medium text-[#6B7280] italic">No vehicle currently assigned</span>
                          )}
                        </div>

                        {/* Assigned Mission */}
                        <div className="flex items-center justify-between pb-2 border-b border-[#F3F4F6]">
                          <span className="font-semibold text-[#6B7280]">Assigned Mission:</span>
                          {assignedMission ? (
                            <span className="font-bold text-[#1E3A8A] bg-[#EFF6FF] px-2 py-0.5 rounded-md">
                              {assignedMission.title} ({assignedMission.priority})
                            </span>
                          ) : (
                            <span className="font-medium text-[#6B7280] italic">No mission currently assigned. Awaiting assignment.</span>
                          )}
                        </div>

                        {/* Assigned Incident */}
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-[#6B7280]">Assigned Incident:</span>
                          {assignedIncident ? (
                            <span className="font-bold text-[#991B1B] bg-[#FEF2F2] px-2 py-0.5 rounded-md">
                              {assignedIncident.title} (Severity {assignedIncident.severityLevel}/5)
                            </span>
                          ) : (
                            <span className="font-medium text-[#6B7280] italic">No incident currently assigned. Operating from EOC base.</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Specialized Skills & Certifications */}
                    <div className="flex flex-col gap-2.5">
                      <span className="text-xs font-bold text-[#111827] uppercase tracking-wider flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-[#8B5CF6]" />
                        Certifications & Specialized Skills
                      </span>

                      <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-4 flex flex-col gap-3">
                        <div>
                          <span className="text-[11px] font-bold text-[#6B7280] uppercase block mb-1.5">
                            Specialized Skills Breakdown
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {pers.specialization && pers.specialization.length > 0 ? (
                              pers.specialization.map((skill, i) => (
                                <span
                                  key={i}
                                  className="px-2.5 py-1 bg-white border border-[#E5E7EB] rounded-lg text-xs font-bold text-[#111827] shadow-2xs"
                                >
                                  {skill}
                                </span>
                              ))
                            ) : (
                              <span className="text-xs text-[#6B7280] italic">Standard General Emergency Response Specialist</span>
                            )}
                          </div>
                        </div>

                        <div className="pt-2 border-t border-[#E5E7EB]">
                          <span className="text-[11px] font-bold text-[#6B7280] uppercase block mb-1.5">
                            Active Certifications & Medical Qualifications
                          </span>
                          <div className="flex flex-col gap-1 text-xs text-[#374151]">
                            {certList.map((cert, i) => (
                              <div key={i} className="flex items-center gap-1.5 font-medium">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                                <span>{cert}</span>
                              </div>
                            ))}
                            {pers.medicalCertification && !certList.includes(pers.medicalCertification) && (
                              <div className="flex items-center gap-1.5 font-bold text-[#06B6D4]">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#06B6D4]" />
                                <span>Medical Qualification: {pers.medicalCertification}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Contact, Location & Activity Telemetry */}
                    <div className="flex flex-col gap-2.5">
                      <span className="text-xs font-bold text-[#111827] uppercase tracking-wider flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#10B981]" />
                        Location, Activity & Contact Directory
                      </span>

                      <div className="bg-white border border-[#E5E7EB] rounded-2xl p-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        <div>
                          <span className="font-semibold text-[#6B7280] block">Contact Phone Number:</span>
                          <span className="font-mono font-bold text-[#111827] flex items-center gap-1 mt-0.5">
                            <Phone className="w-3 h-3 text-[#10B981]" /> {pers.contactNumber}
                          </span>
                        </div>
                        <div>
                          <span className="font-semibold text-[#6B7280] block">Emergency Contact:</span>
                          <span className="font-medium text-[#111827] mt-0.5 block">{emergencyContactInfo}</span>
                        </div>
                        <div className="md:col-span-2 pt-2 border-t border-[#F3F4F6]">
                          <span className="font-semibold text-[#6B7280] block">Current Staging / Field Location:</span>
                          <span className="font-bold text-[#111827] mt-0.5 block">{currentLocationStr}</span>
                        </div>
                        <div className="md:col-span-2 pt-1">
                          <span className="font-semibold text-[#6B7280] block">Last Activity Log:</span>
                          <span className="font-medium text-[#4B5563] italic mt-0.5 block">"{lastActivityStr}"</span>
                        </div>
                      </div>
                    </div>

                    {/* Deployment History (Simulation) */}
                    <div className="flex flex-col gap-2.5">
                      <span className="text-xs font-bold text-[#111827] uppercase tracking-wider flex items-center gap-1.5">
                        <History className="w-4 h-4 text-[#D97706]" />
                        Deployment History (Simulated Records)
                      </span>

                      <div className="flex flex-col gap-2">
                        {deploymentHist && deploymentHist.length > 0 ? (
                          deploymentHist.map((dep, idx) => (
                            <div
                              key={idx}
                              className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-3 flex flex-col gap-1 text-xs"
                            >
                              <div className="flex items-center justify-between font-bold text-[#111827]">
                                <span>{dep.missionTitle}</span>
                                <span className="text-[#6B7280] font-mono text-[11px]">{dep.date}</span>
                              </div>
                              <div className="text-[#4B5563]">{dep.roleOrOutcome}</div>
                            </div>
                          ))
                        ) : (
                          <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-4 text-xs text-[#6B7280] italic">
                            No deployment history recorded. Personnel member on first active operational tour.
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* ========================================================= */}
              {/* 3. VEHICLE DETAILS PANEL */}
              {/* ========================================================= */}
              {isVehicle(selectedAsset) && (() => {
                const vehicle = selectedAsset;
                const assignedTeam = vehicle.assignedTeamId ? getTeamById(vehicle.assignedTeamId) : null;
                const assignedMission = vehicle.assignedMissionId ? getMissionById(vehicle.assignedMissionId) : null;

                return (
                  <div className="flex flex-col gap-4">
                    <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-5 flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#111827] uppercase tracking-wider flex items-center gap-1.5">
                          <Truck className="w-4 h-4 text-[#10B981]" />
                          Vehicle Specifications & Telemetry
                        </span>
                        <span className="px-2.5 py-1 bg-white border border-[#E5E7EB] rounded-lg font-bold text-xs text-[#111827]">
                          {vehicle.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <strong>Callsign:</strong> <span className="font-mono">{vehicle.callsign}</span>
                        </div>
                        <div>
                          <strong>Unit Type:</strong> {vehicle.type}
                        </div>
                        <div>
                          <strong>Fuel / Battery Level:</strong> <span className="font-bold text-[#10B981]">{vehicle.fuelLevel}%</span>
                        </div>
                        <div>
                          <strong>Passenger Capacity:</strong> {vehicle.capacity.passengers} pax ({vehicle.capacity.cargoKg}kg cargo)
                        </div>
                        <div>
                          <strong>Current Location:</strong> {vehicle.location}
                        </div>
                        <div>
                          <strong>Last Maintenance:</strong> {vehicle.lastMaintenance}
                        </div>
                      </div>
                    </div>

                    {/* Assigned Operational Unit info for Vehicle */}
                    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-4 flex flex-col gap-3 text-xs">
                      <div className="flex items-center justify-between pb-2 border-b border-[#F3F4F6]">
                        <span className="font-semibold text-[#6B7280]">Assigned Team:</span>
                        {assignedTeam ? (
                          <span className="font-bold text-[#111827]">{assignedTeam.name}</span>
                        ) : (
                          <span className="font-medium text-[#6B7280] italic">No team currently assigned. Operating from motor pool.</span>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[#6B7280]">Assigned Mission:</span>
                        {assignedMission ? (
                          <span className="font-bold text-[#1E3A8A]">{assignedMission.title}</span>
                        ) : (
                          <span className="font-medium text-[#6B7280] italic">No mission currently assigned. Staged for dispatch.</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* ========================================================= */}
              {/* 4. SHELTER DETAILS PANEL */}
              {/* ========================================================= */}
              {isShelter(selectedAsset) && (
                <div className="flex flex-col gap-4">
                  <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-5 flex flex-col gap-4">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="uppercase tracking-wider text-[#111827] flex items-center gap-1.5">
                        <Home className="w-4 h-4 text-[#3B82F6]" />
                        Occupancy Metrics & Supplies
                      </span>
                      <span className="text-[#10B981] font-extrabold">{selectedAsset.availableBeds} beds available</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <strong>Total Capacity:</strong> {selectedAsset.capacity} residents
                      </div>
                      <div>
                        <strong>Current Occupancy:</strong> {selectedAsset.currentOccupancy} residents
                      </div>
                      <div>
                        <strong>Medical Staff On Site:</strong> {selectedAsset.medicalStaffCount} personnel
                      </div>
                      <div>
                        <strong>Food Supply Reserves:</strong> {selectedAsset.foodSuppliesDays} operational days
                      </div>
                      <div>
                        <strong>Water Supply Reserves:</strong> {selectedAsset.waterSuppliesDays} operational days
                      </div>
                      <div>
                        <strong>Direct Contact:</strong> <span className="font-mono">{selectedAsset.contactPhone}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-[#E5E7EB] rounded-2xl p-4 text-xs text-[#4B5563] flex flex-col gap-1.5">
                    <div className="font-bold text-[#111827]">Shelter Operational Status</div>
                    <div>
                      {selectedAsset.status === 'Active'
                        ? 'Fully active and accepting displaced residents. Medical triage and food distribution active 24/7.'
                        : 'Shelter currently at or near maximum capacity or staged for overflow allocation.'}
                    </div>
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* 5. HOSPITAL DETAILS PANEL */}
              {/* ========================================================= */}
              {isHospital(selectedAsset) && (
                <div className="flex flex-col gap-4">
                  <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-5 flex flex-col gap-3">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="uppercase tracking-wider text-[#111827] flex items-center gap-1.5">
                        <Activity className="w-4 h-4 text-[#EF4444]" />
                        Emergency Surge & Trauma Capability
                      </span>
                      <span className="text-[#EF4444] font-extrabold">{selectedAsset.emergencyStatus}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <strong>Trauma Designation:</strong> {selectedAsset.traumaCapability}
                      </div>
                      <div>
                        <strong>Helipad Operational:</strong> {selectedAsset.helipadAvailable ? 'Yes • Ready for Medevac' : 'No Helipad'}
                      </div>
                      <div>
                        <strong>Avail Emergency Beds:</strong> {selectedAsset.availableEmergencyBeds} / {selectedAsset.totalEmergencyBeds}
                      </div>
                      <div>
                        <strong>Avail ICU Beds:</strong> {selectedAsset.availableIcuBeds} / {selectedAsset.totalIcuBeds}
                      </div>
                      <div>
                        <strong>On-Duty Doctors:</strong> {selectedAsset.doctorCount} physicians
                      </div>
                      <div>
                        <strong>On-Duty Nurses:</strong> {selectedAsset.nurseCount} nurses & techs
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-[#E5E7EB] rounded-2xl p-4 text-xs text-[#4B5563] flex flex-col gap-1.5">
                    <div className="font-bold text-[#111827]">Hospital Emergency Coordination</div>
                    <div>
                      Primary regional medical facility handling severe trauma and mass casualty stabilization from active disaster sectors. Direct EOC telemetry active.
                    </div>
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* 6. EQUIPMENT DETAILS PANEL */}
              {/* ========================================================= */}
              {isEquipment(selectedAsset) && (() => {
                const eq = selectedAsset;
                const assignedTeam = eq.assignedTeamId ? getTeamById(eq.assignedTeamId) : null;
                const assignedMission = eq.currentMissionId ? getMissionById(eq.currentMissionId) : null;

                return (
                  <div className="flex flex-col gap-4">
                    <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-5 flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#111827] uppercase tracking-wider flex items-center gap-1.5">
                          <Package className="w-4 h-4 text-[#8B5CF6]" />
                          Equipment Telemetry & Condition
                        </span>
                        <span className="px-2.5 py-1 bg-white border border-[#E5E7EB] rounded-lg font-bold text-xs text-[#374151]">
                          {eq.condition}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <strong>Category:</strong> {eq.category}
                        </div>
                        <div>
                          <strong>Serial Number:</strong> <span className="font-mono font-bold">{eq.serialNumber}</span>
                        </div>
                        <div>
                          <strong>Availability Status:</strong> {eq.availability}
                        </div>
                        <div>
                          <strong>Storage Location:</strong> {eq.location}
                        </div>
                      </div>
                    </div>

                    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-4 flex flex-col gap-3 text-xs">
                      <div className="flex items-center justify-between pb-2 border-b border-[#F3F4F6]">
                        <span className="font-semibold text-[#6B7280]">Assigned Team:</span>
                        {assignedTeam ? (
                          <span className="font-bold text-[#111827]">{assignedTeam.name}</span>
                        ) : (
                          <span className="font-medium text-[#6B7280] italic">No team assigned. In central warehouse inventory.</span>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[#6B7280]">Assigned Mission:</span>
                        {assignedMission ? (
                          <span className="font-bold text-[#1E3A8A]">{assignedMission.title}</span>
                        ) : (
                          <span className="font-medium text-[#6B7280] italic">No mission currently assigned. Available for requisition.</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Footer Action Bar (Dispatch Simulation for Teams) */}
            {isTeam(selectedAsset) && (
              <div className="p-6 bg-[#F9FAFB] border-t border-[#E5E7EB] flex items-center justify-between gap-4 sticky bottom-0 z-20">
                <div>
                  <div className="text-xs font-bold text-[#111827]">Operational Deployment</div>
                  <div className="text-[11px] text-[#6B7280]">
                    Triggers instant in-memory transition to En Route status.
                  </div>
                </div>

                <button
                  onClick={() => {
                    onDispatchTeam(selectedAsset);
                  }}
                  disabled={selectedAsset.status === 'En Route' || selectedAsset.status === 'Busy'}
                  className={`py-2.5 px-6 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                    selectedAsset.status === 'En Route' || selectedAsset.status === 'Busy'
                      ? 'bg-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
                      : 'bg-[#111827] hover:bg-[#1F2937] text-white shadow-md'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{selectedAsset.status === 'En Route' ? 'Currently En Route' : 'Dispatch Team'}</span>
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
export default AssetDetailsSlideOver;
