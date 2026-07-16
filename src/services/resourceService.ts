import {
  mockTeams,
  mockVehicles,
  mockShelters,
  mockHospitals,
  mockEquipment,
  mockPersonnel,
} from '../mockData/operationalAssets';
import type {
  Incident,
  Mission,
  Team,
  Vehicle,
  Shelter,
  Hospital,
  Equipment,
  Personnel,
  Alert,
} from '../types';

/**
 * Enterprise Resource Service Layer (Phase 5B)
 * 
 * Centralized, modular service layer acting as the exclusive bridge between
 * RescueLens AI frontend pages/components and the Operational Assets Data Layer.
 * 
 * Future replacement of in-memory stores with REST APIs, GraphQL, Firebase,
 * Supabase, or Government EOC APIs requires changing only the internal
 * implementation of this class—zero UI changes will ever be needed.
 */
class ResourceServiceClass {
  // ============================================================================
  // INTERNAL STATE STORES (Initialized clean with zero incidents/deployments)
  // ============================================================================
  private incidents: Incident[] = [];
  private missions: Mission[] = [];
  private teams: Team[] = mockTeams.map((t) => ({
    ...t,
    status: 'Available' as const,
    currentMissionId: null,
    assignedIncidentId: null,
  }));
  private vehicles: Vehicle[] = mockVehicles.map((v) => ({
    ...v,
    status: 'Available' as const,
    assignedTeamId: null,
    assignedMissionId: null,
  }));
  private shelters: Shelter[] = mockShelters.map((s) => ({
    ...s,
    currentOccupancy: 0,
    assignedTeamIds: [],
    assignedIncidentIds: [],
  }));
  private hospitals: Hospital[] = mockHospitals.map((h) => ({
    ...h,
    assignedIncidentIds: [],
  }));
  private equipment: Equipment[] = mockEquipment.map((e) => ({
    ...e,
    availability: 'Available' as const,
    assignedTeamId: null,
    currentMissionId: null,
  }));
  private personnel: Personnel[] = [...mockPersonnel];
  private alerts: Alert[] = [];
  private listeners: Array<() => void> = [];

  public subscribe(listener: () => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  public notifyListeners(): void {
    this.listeners.forEach((l) => {
      try {
        l();
      } catch (e) {
        console.error('Listener error:', e);
      }
    });
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('rescuelens-data-change', { detail: { timestamp: Date.now() } }));
    }
  }

  // ============================================================================
  // 1. INCIDENTS (Grouped Queries, Search, Filter & Sort)
  // ============================================================================

  public getIncidents(): Incident[] {
    return [...this.incidents];
  }

  public getIncidentById(id: string): Incident | null {
    const found = this.incidents.find((i) => i.id === id);
    return found ? { ...found } : null;
  }

  public getActiveIncidents(): Incident[] {
    return this.incidents
      .filter((i) => i.status === 'Active' || i.status === 'Critical')
      .map((i) => ({ ...i }));
  }

  public getCriticalIncidents(): Incident[] {
    return this.incidents
      .filter((i) => i.status === 'Critical' || i.severityLevel === 5)
      .map((i) => ({ ...i }));
  }

  public searchIncidents(query: string): Incident[] {
    if (!query.trim()) return this.getIncidents();
    const q = query.toLowerCase();
    return this.incidents
      .filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.regionBlock.toLowerCase().includes(q) ||
          i.type.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q)
      )
      .map((i) => ({ ...i }));
  }

  public sortIncidentsBySeverity(order: 'asc' | 'desc' = 'desc'): Incident[] {
    return [...this.incidents].sort((a, b) =>
      order === 'desc' ? b.severityLevel - a.severityLevel : a.severityLevel - b.severityLevel
    );
  }

  public sortIncidentsByLastUpdated(): Incident[] {
    return [...this.incidents].sort((a, b) => {
      // Prioritize 'Just now' or minutes ago syntax
      const parseMinutes = (str: string) => {
        if (str.toLowerCase().includes('just now')) return 0;
        const match = str.match(/(\d+)\s*min/);
        return match ? parseInt(match[1], 10) : 999;
      };
      return parseMinutes(a.lastUpdated) - parseMinutes(b.lastUpdated);
    });
  }

  // ============================================================================
  // 2. TEAMS (Grouped Queries, Search, Filter & Sort)
  // ============================================================================

  public getTeams(): Team[] {
    return [...this.teams];
  }

  public getTeamById(id: string): Team | null {
    const found = this.teams.find((t) => t.id === id);
    return found ? { ...found } : null;
  }

  public getAvailableTeams(): Team[] {
    return this.teams
      .filter((t) => t.status === 'Available' || t.status === 'Staged')
      .map((t) => ({ ...t }));
  }

  public getBusyTeams(): Team[] {
    return this.teams
      .filter((t) => t.status === 'Busy' || t.status === 'En Route')
      .map((t) => ({ ...t }));
  }

  public getTeamsByStatus(status: Team['status']): Team[] {
    return this.teams.filter((t) => t.status === status).map((t) => ({ ...t }));
  }

  public searchTeams(query: string): Team[] {
    if (!query.trim()) return this.getTeams();
    const q = query.toLowerCase();
    return this.teams
      .filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.type.toLowerCase().includes(q) ||
          t.baseLocation.toLowerCase().includes(q) ||
          (t.notes && t.notes.toLowerCase().includes(q))
      )
      .map((t) => ({ ...t }));
  }

  public sortTeamsByReadiness(order: 'asc' | 'desc' = 'desc'): Team[] {
    return [...this.teams].sort((a, b) =>
      order === 'desc' ? b.readiness - a.readiness : a.readiness - b.readiness
    );
  }

  public sortTeamsByEta(): Team[] {
    return [...this.teams].sort((a, b) => {
      const parseEta = (eta: string | null) => {
        if (!eta) return 999;
        if (eta.toLowerCase().includes('on scene')) return 0;
        const match = eta.match(/(\d+)\s*min/);
        return match ? parseInt(match[1], 10) : 999;
      };
      return parseEta(a.estimatedArrival) - parseEta(b.estimatedArrival);
    });
  }

  // ============================================================================
  // 3. MISSIONS (Grouped Queries & Search)
  // ============================================================================

  public getMissions(): Mission[] {
    return [...this.missions];
  }

  public getMissionById(id: string): Mission | null {
    const found = this.missions.find((m) => m.id === id);
    return found ? { ...found } : null;
  }

  public getMission(id: string): Mission | null {
    return this.getMissionById(id);
  }

  public getMissionByIncident(incidentId: string): Mission[] {
    return this.missions
      .filter((m) => m.assignedIncidentId === incidentId)
      .map((m) => ({ ...m }));
  }

  public searchMissions(query: string): Mission[] {
    if (!query.trim()) return this.getMissions();
    const q = query.toLowerCase();
    return this.missions
      .filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.type.toLowerCase().includes(q) ||
          m.destinationLocation.toLowerCase().includes(q) ||
          m.objectives.some((obj) => obj.toLowerCase().includes(q))
      )
      .map((m) => ({ ...m }));
  }

  // ============================================================================
  // 4. VEHICLES (Grouped Queries, Search & Filter)
  // ============================================================================

  public getVehicles(): Vehicle[] {
    return [...this.vehicles];
  }

  public getVehicleById(id: string): Vehicle | null {
    const found = this.vehicles.find((v) => v.id === id);
    return found ? { ...found } : null;
  }

  public getAvailableVehicles(): Vehicle[] {
    return this.vehicles.filter((v) => v.status === 'Available').map((v) => ({ ...v }));
  }

  public getVehiclesByStatus(status: Vehicle['status']): Vehicle[] {
    return this.vehicles.filter((v) => v.status === status).map((v) => ({ ...v }));
  }

  public searchVehicles(query: string): Vehicle[] {
    if (!query.trim()) return this.getVehicles();
    const q = query.toLowerCase();
    return this.vehicles
      .filter(
        (v) =>
          v.name.toLowerCase().includes(q) ||
          v.type.toLowerCase().includes(q) ||
          v.callsign.toLowerCase().includes(q) ||
          v.location.toLowerCase().includes(q)
      )
      .map((v) => ({ ...v }));
  }

  // ============================================================================
  // 5. SHELTERS (Grouped Queries, Search, Filter & Sort)
  // ============================================================================

  public getShelters(): Shelter[] {
    return [...this.shelters];
  }

  public getShelterById(id: string): Shelter | null {
    const found = this.shelters.find((s) => s.id === id);
    return found ? { ...found } : null;
  }

  public getAvailableShelters(): Shelter[] {
    return this.shelters
      .filter((s) => s.availableBeds > 0 && (s.status === 'Active' || s.status === 'Standby'))
      .map((s) => ({ ...s }));
  }

  public searchShelters(query: string): Shelter[] {
    if (!query.trim()) return this.getShelters();
    const q = query.toLowerCase();
    return this.shelters
      .filter((s) => s.name.toLowerCase().includes(q) || s.location.toLowerCase().includes(q))
      .map((s) => ({ ...s }));
  }

  public sortSheltersByCapacity(order: 'asc' | 'desc' = 'desc'): Shelter[] {
    return [...this.shelters].sort((a, b) =>
      order === 'desc' ? b.capacity - a.capacity : a.capacity - b.capacity
    );
  }

  // ============================================================================
  // 6. HOSPITALS (Grouped Queries, Search & Filter)
  // ============================================================================

  public getHospitals(): Hospital[] {
    return [...this.hospitals];
  }

  public getHospitalById(id: string): Hospital | null {
    const found = this.hospitals.find((h) => h.id === id);
    return found ? { ...found } : null;
  }

  public getHospitalsWithIcu(): Hospital[] {
    return this.hospitals.filter((h) => h.availableIcuBeds > 0).map((h) => ({ ...h }));
  }

  public searchHospitals(query: string): Hospital[] {
    if (!query.trim()) return this.getHospitals();
    const q = query.toLowerCase();
    return this.hospitals
      .filter(
        (h) =>
          h.name.toLowerCase().includes(q) ||
          h.location.toLowerCase().includes(q) ||
          h.traumaCapability.toLowerCase().includes(q) ||
          h.emergencyStatus.toLowerCase().includes(q)
      )
      .map((h) => ({ ...h }));
  }

  // ============================================================================
  // 7. PERSONNEL (Grouped Queries & Search)
  // ============================================================================

  public getPersonnel(): Personnel[] {
    return [...this.personnel];
  }

  public getPersonnelById(id: string): Personnel | null {
    const found = this.personnel.find((p) => p.id === id);
    return found ? { ...found } : null;
  }

  public getPersonnelByTeam(teamId: string): Personnel[] {
    return this.personnel.filter((p) => p.assignedTeamId === teamId).map((p) => ({ ...p }));
  }

  public searchPersonnel(query: string): Personnel[] {
    if (!query.trim()) return this.getPersonnel();
    const q = query.toLowerCase();
    return this.personnel
      .filter(
        (p) =>
          p.firstName.toLowerCase().includes(q) ||
          p.lastName.toLowerCase().includes(q) ||
          p.role.toLowerCase().includes(q) ||
          p.rankOrTitle.toLowerCase().includes(q) ||
          p.specialization.some((s) => s.toLowerCase().includes(q))
      )
      .map((p) => ({ ...p }));
  }

  // ============================================================================
  // 8. EQUIPMENT (Grouped Queries & Search)
  // ============================================================================

  public getEquipment(): Equipment[] {
    return [...this.equipment];
  }

  public getEquipmentById(id: string): Equipment | null {
    const found = this.equipment.find((e) => e.id === id);
    return found ? { ...found } : null;
  }

  public getEquipmentByTeam(teamId: string): Equipment[] {
    return this.equipment.filter((e) => e.assignedTeamId === teamId).map((e) => ({ ...e }));
  }

  public searchEquipment(query: string): Equipment[] {
    if (!query.trim()) return this.getEquipment();
    const q = query.toLowerCase();
    return this.equipment
      .filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q) ||
          e.serialNumber.toLowerCase().includes(q) ||
          e.location.toLowerCase().includes(q)
      )
      .map((e) => ({ ...e }));
  }

  // ============================================================================
  // 9. ALERTS (Grouped Queries & Search)
  // ============================================================================

  public getAlerts(): Alert[] {
    return [...this.alerts];
  }

  public getAlertById(id: string): Alert | null {
    const found = this.alerts.find((a) => a.id === id);
    return found ? { ...found } : null;
  }

  public getAlertsByIncident(incidentId: string): Alert[] {
    return this.alerts.filter((a) => a.originatingIncidentId === incidentId).map((a) => ({ ...a }));
  }

  public searchAlerts(query: string): Alert[] {
    if (!query.trim()) return this.getAlerts();
    const q = query.toLowerCase();
    return this.alerts
      .filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.type.toLowerCase().includes(q) ||
          a.targetRegion.toLowerCase().includes(q) ||
          a.recommendedAction.toLowerCase().includes(q)
      )
      .map((a) => ({ ...a }));
  }

  // ============================================================================
  // 10. SIMULATION ACTIONS (In-Memory State Mutations)
  // ============================================================================

  /**
   * Dispatches a team to active operational duty.
   */
  public dispatchTeam(teamId: string, missionId?: string, incidentId?: string): Team | null {
    const team = this.teams.find((t) => t.id === teamId);
    if (!team) return null;

    team.status = 'En Route';
    team.estimatedArrival = '12 mins';
    team.lastUpdated = 'Just now';

    if (missionId) team.currentMissionId = missionId;
    if (incidentId) team.assignedIncidentId = incidentId;

    if (team.currentMissionId) {
      const mission = this.missions.find((m) => m.id === team.currentMissionId);
      if (mission) {
        mission.status = 'In Progress';
        if (!mission.assignedTeamIds.includes(team.id)) mission.assignedTeamIds.push(team.id);
        if (!team.assignedIncidentId && mission.assignedIncidentId) {
          team.assignedIncidentId = mission.assignedIncidentId;
        }
      }
    }

    if (team.assignedIncidentId) {
      const incident = this.incidents.find((i) => i.id === team.assignedIncidentId);
      if (incident) {
        incident.lastUpdated = 'Just now';
        if (!incident.recommendedTeamIds.includes(team.id)) incident.recommendedTeamIds.push(team.id);
      }
    }

    if (team.assignedVehicleId) {
      const vehicle = this.vehicles.find((v) => v.id === team.assignedVehicleId);
      if (vehicle) {
        vehicle.status = 'Dispatched';
        vehicle.assignedMissionId = team.currentMissionId;
      }
    }

    if (team.assignedEquipmentIds && team.assignedEquipmentIds.length > 0) {
      team.assignedEquipmentIds.forEach((eqId) => {
        const eq = this.equipment.find((e) => e.id === eqId);
        if (eq) {
          eq.availability = 'Deployed';
          eq.currentMissionId = team.currentMissionId;
        }
      });
    }

    if (team.members && team.members.length > 0) {
      team.members.forEach((persId) => {
        const pers = this.personnel.find((p) => p.id === persId);
        if (pers) {
          pers.status = 'Deployed';
          pers.availability = 'Assigned';
          pers.assignedMissionId = team.currentMissionId;
        }
      });
    }

    this.notifyListeners();
    return { ...team };
  }

  public assignMission(teamId: string, missionId: string): { team: Team; mission: Mission } | null {
    const team = this.teams.find((t) => t.id === teamId);
    const mission = this.missions.find((m) => m.id === missionId);

    if (!team || !mission) return null;

    team.currentMissionId = mission.id;
    team.assignedIncidentId = mission.assignedIncidentId;
    team.lastUpdated = 'Just now';

    if (!mission.assignedTeamIds.includes(team.id)) mission.assignedTeamIds.push(team.id);
    if (mission.status === 'Pending') mission.status = 'In Progress';

    if (team.assignedVehicleId) {
      const vehicle = this.vehicles.find((v) => v.id === team.assignedVehicleId);
      if (vehicle) vehicle.assignedMissionId = mission.id;
    }

    if (team.assignedEquipmentIds) {
      team.assignedEquipmentIds.forEach((eqId) => {
        const eq = this.equipment.find((e) => e.id === eqId);
        if (eq) eq.currentMissionId = mission.id;
      });
    }

    if (team.members) {
      team.members.forEach((persId) => {
        const pers = this.personnel.find((p) => p.id === persId);
        if (pers) pers.assignedMissionId = mission.id;
      });
    }

    this.notifyListeners();
    return { team: { ...team }, mission: { ...mission } };
  }

  public completeMission(missionId: string): Mission | null {
    const mission = this.missions.find((m) => m.id === missionId);
    if (!mission) return null;

    mission.status = 'Completed';
    mission.actualCompletionTime = new Date().toISOString();

    this.teams.forEach((team) => {
      if (team.currentMissionId === mission.id) {
        team.status = 'Available';
        team.currentMissionId = null;
        team.estimatedArrival = null;
        team.lastUpdated = 'Just now';

        if (team.assignedVehicleId) {
          const vehicle = this.vehicles.find((v) => v.id === team.assignedVehicleId);
          if (vehicle) {
            vehicle.status = 'Available';
            vehicle.assignedMissionId = null;
          }
        }

        if (team.assignedEquipmentIds) {
          team.assignedEquipmentIds.forEach((eqId) => {
            const eq = this.equipment.find((e) => e.id === eqId);
            if (eq) {
              eq.availability = 'Available';
              eq.currentMissionId = null;
            }
          });
        }

        if (team.members) {
          team.members.forEach((persId) => {
            const pers = this.personnel.find((p) => p.id === persId);
            if (pers) {
              pers.status = 'On Duty';
              pers.availability = 'Available';
              pers.assignedMissionId = null;
            }
          });
        }
      }
    });

    this.notifyListeners();
    return { ...mission };
  }

  public updateTeamStatus(teamId: string, status: Team['status']): Team | null {
    const team = this.teams.find((t) => t.id === teamId);
    if (!team) return null;

    team.status = status;
    team.lastUpdated = 'Just now';

    if (status === 'Available' || status === 'Offline') {
      team.estimatedArrival = null;
      if (team.assignedVehicleId) {
        const vehicle = this.vehicles.find((v) => v.id === team.assignedVehicleId);
        if (vehicle) vehicle.status = 'Available';
      }
    } else if (status === 'En Route') {
      team.estimatedArrival = '12 mins';
      if (team.assignedVehicleId) {
        const vehicle = this.vehicles.find((v) => v.id === team.assignedVehicleId);
        if (vehicle) vehicle.status = 'Dispatched';
      }
    }

    this.notifyListeners();
    return { ...team };
  }

  public assignVehicle(teamId: string, vehicleId: string): { team: Team; vehicle: Vehicle } | null {
    const team = this.teams.find((t) => t.id === teamId);
    const vehicle = this.vehicles.find((v) => v.id === vehicleId);

    if (!team || !vehicle) return null;

    if (team.assignedVehicleId && team.assignedVehicleId !== vehicleId) {
      const oldVehicle = this.vehicles.find((v) => v.id === team.assignedVehicleId);
      if (oldVehicle) {
        oldVehicle.assignedTeamId = null;
        oldVehicle.assignedMissionId = null;
        oldVehicle.status = 'Available';
      }
    }

    team.assignedVehicleId = vehicle.id;
    team.lastUpdated = 'Just now';

    vehicle.assignedTeamId = team.id;
    vehicle.assignedMissionId = team.currentMissionId;
    vehicle.status = team.status === 'En Route' || team.status === 'Busy' ? 'Dispatched' : 'In Use';

    this.notifyListeners();
    return { team: { ...team }, vehicle: { ...vehicle } };
  }

  public assignEquipment(teamId: string, equipmentId: string): { team: Team; equipment: Equipment } | null {
    const team = this.teams.find((t) => t.id === teamId);
    const equipment = this.equipment.find((e) => e.id === equipmentId);

    if (!team || !equipment) return null;

    if (!team.assignedEquipmentIds.includes(equipment.id)) {
      team.assignedEquipmentIds.push(equipment.id);
    }
    team.lastUpdated = 'Just now';

    equipment.assignedTeamId = team.id;
    equipment.currentMissionId = team.currentMissionId;
    equipment.availability = team.status === 'Available' ? 'Reserved' : 'Deployed';

    this.notifyListeners();
    return { team: { ...team }, equipment: { ...equipment } };
  }

  public generateAlert(alertInput: string | Partial<Alert>): Alert | null {
    if (typeof alertInput === 'string') {
      const existing = this.alerts.find((a) => a.id === alertInput);
      if (existing) {
        existing.status = 'Active';
        existing.alertTimestamp = new Date().toISOString();
        this.notifyListeners();
        return { ...existing };
      }
      return null;
    } else {
      const newId = alertInput.id || `ALERT-${Date.now()}`;
      const newAlert: Alert = {
        id: newId,
        title: alertInput.title || 'Emergency Advisory Broadcast',
        type: alertInput.type || 'Flood Warning',
        severity: alertInput.severity || 'High',
        status: alertInput.status || 'Active',
        originatingIncidentId: alertInput.originatingIncidentId || 'INC-001',
        targetRegion: alertInput.targetRegion || 'River Basin Region',
        recommendedAction: alertInput.recommendedAction || 'Follow emergency personnel instructions and evacuation routes.',
        targetAudience: alertInput.targetAudience || 'Citizens',
        deliveryChannels: alertInput.deliveryChannels || ['SMS', 'Push Notification', 'Public Dashboard'],
        alertTimestamp: new Date().toISOString(),
        acknowledgementStatus: alertInput.acknowledgementStatus || {
          acknowledgedCount: 0,
          targetCount: 1000,
          deliveryRatePercent: 100,
        },
      };

      this.alerts.push(newAlert);

      if (newAlert.originatingIncidentId) {
        const incident = this.incidents.find((i) => i.id === newAlert.originatingIncidentId);
        if (incident && !incident.generatedAlertIds.includes(newAlert.id)) {
          incident.generatedAlertIds.push(newAlert.id);
          incident.lastUpdated = 'Just now';
        }
      }

      this.notifyListeners();
      return { ...newAlert };
    }
  }

  public resolveIncident(incidentId: string): Incident | null {
    const incident = this.incidents.find((i) => i.id === incidentId);
    if (!incident) return null;

    incident.status = 'Resolved';
    incident.lastUpdated = 'Just now';

    // Complete all missions assigned to or linked with this incident
    this.missions.forEach((mission) => {
      if (mission.assignedIncidentId === incident.id) {
        mission.status = 'Completed';
        mission.actualCompletionTime = new Date().toISOString();
      }
    });

    this.notifyListeners();
    return { ...incident };
  }

  /**
   * Synchronizes a CitizenReport into the central Incident store when verified
   */
  public syncIncidentFromReport(report: any): Incident {
    const existingIndex = this.incidents.findIndex(
      (i) => i.id === report.id || i.id === report.id.replace('CIT-', 'INC-') || i.id.replace('INC-', 'CIT-') === report.id
    );

    const incidentTypeStr = (report.disasterType || 'Flood').toString().toLowerCase();
    const incidentType: Incident['type'] = incidentTypeStr.includes('flood')
      ? 'Flood'
      : incidentTypeStr.includes('fire')
      ? 'Wildfire'
      : incidentTypeStr.includes('landslide')
      ? 'Landslide'
      : incidentTypeStr.includes('earthquake')
      ? 'Earthquake'
      : incidentTypeStr.includes('storm')
      ? 'Severe Storm'
      : 'Industrial Accident';

    const targetId = report.id.startsWith('INC-') ? report.id : report.id.replace('CIT-', 'INC-');

    if (existingIndex !== -1) {
      const existing = this.incidents[existingIndex];
      existing.status = report.priority === 'Critical' ? 'Critical' : 'Active';
      existing.aiConfidence = report.aiConfidence || existing.aiConfidence;
      existing.lastUpdated = 'Just now';
      this.notifyListeners();
      return { ...existing };
    }

    const newIncident: Incident = {
      id: targetId,
      title: `${report.disasterType} Emergency — ${report.region ? report.region.split('•')[0].trim() : 'Active Block'}`,
      type: incidentType,
      regionBlock: report.region || 'Sector 4',
      coordinates: report.coordinates || { lat: 34.0522, lng: -118.2437 },
      status: report.priority === 'Critical' ? 'Critical' : 'Active',
      severityLevel: report.priority === 'Critical' ? 5 : report.priority === 'High' ? 4 : 3,
      aiConfidence: report.aiConfidence || 92,
      threatScore: report.priority === 'Critical' ? 95 : report.priority === 'High' ? 84 : 70,
      recommendedTeamIds: ['TEAM-ALPHA', 'TEAM-DELTA'],
      assignedMissionIds: [],
      affectedPopulationEstimated: Math.floor(1800 + Math.random() * 6000),
      assignedShelterIds: ['SHELTER-04'],
      assignedHospitalIds: ['HOSP-01'],
      generatedAlertIds: [],
      startTime: report.timestamp || 'Just now',
      lastUpdated: 'Just now',
      description: report.description || `AI verified ${report.disasterType} emergency reported in ${report.region}.`,
    };

    this.incidents.unshift(newIncident);

    // Auto-generate alert for verified incident
    this.generateAlert({
      title: `Emergency Advisory: ${newIncident.title}`,
      type: `${newIncident.type} Warning` as any,
      severity: newIncident.status === 'Critical' ? 'Critical' : 'High',
      status: 'Active',
      originatingIncidentId: newIncident.id,
      targetRegion: newIncident.regionBlock,
      recommendedAction: 'Follow evacuation directives and avoid affected sector roadways.',
    });

    this.notifyListeners();
    return { ...newIncident };
  }

  /**
   * Moves corresponding incident to Resolved when a CitizenReport is rejected or resolved
   */
  public resolveOrRejectIncidentFromReport(report: any): void {
    const targetId = report.id.startsWith('INC-') ? report.id : report.id.replace('CIT-', 'INC-');
    const existingIndex = this.incidents.findIndex(
      (i) => i.id === report.id || i.id === targetId || i.id.replace('INC-', 'CIT-') === report.id
    );

    if (existingIndex !== -1) {
      this.resolveIncident(this.incidents[existingIndex].id);
    }
    this.notifyListeners();
  }

  // ============================================================================
  // 11. LOOKUP HELPERS (Relational Subgraph Resolvers)
  // ============================================================================

  /**
   * Returns Team + Assigned Vehicle + Assigned Equipment + Current Mission
   */
  public getTeamWithVehicle(teamId: string): {
    team: Team;
    vehicle: Vehicle | null;
    equipmentList: Equipment[];
    currentMission: Mission | null;
  } | null {
    const team = this.getTeamById(teamId);
    if (!team) return null;

    const vehicle = team.assignedVehicleId ? this.getVehicleById(team.assignedVehicleId) : null;
    const equipmentList = team.assignedEquipmentIds
      .map((eqId) => this.getEquipmentById(eqId))
      .filter((e): e is Equipment => e !== null);
    const currentMission = team.currentMissionId ? this.getMissionById(team.currentMissionId) : null;

    return {
      team,
      vehicle,
      equipmentList,
      currentMission,
    };
  }

  /**
   * Returns Incident + Mission(s) + Assigned Team(s) + Assigned Vehicle(s) + Alert(s) + Shelter(s) + Hospital(s)
   */
  public getIncidentOverview(incidentId: string): {
    incident: Incident;
    missions: Mission[];
    assignedTeams: Team[];
    assignedVehicles: Vehicle[];
    alerts: Alert[];
    shelters: Shelter[];
    hospitals: Hospital[];
  } | null {
    const incident = this.getIncidentById(incidentId);
    if (!incident) return null;

    const missions = this.getMissionByIncident(incident.id);
    const assignedTeams = this.teams
      .filter((t) => t.assignedIncidentId === incident.id || incident.recommendedTeamIds.includes(t.id))
      .map((t) => ({ ...t }));
    
    // Collect all vehicles assigned to these teams or missions
    const assignedVehicles = this.vehicles
      .filter((v) => v.assignedMissionId && missions.some((m) => m.id === v.assignedMissionId))
      .map((v) => ({ ...v }));

    const alerts = this.getAlertsByIncident(incident.id);
    const shelters = incident.assignedShelterIds
      .map((sId) => this.getShelterById(sId))
      .filter((s): s is Shelter => s !== null);
    const hospitals = incident.assignedHospitalIds
      .map((hId) => this.getHospitalById(hId))
      .filter((h): h is Hospital => h !== null);

    return {
      incident,
      missions,
      assignedTeams,
      assignedVehicles,
      alerts,
      shelters,
      hospitals,
    };
  }

  /**
   * Returns all linked entities for a specific mission.
   */
  public getMissionDetails(missionId: string): {
    mission: Mission;
    incident: Incident | null;
    assignedTeams: Team[];
    assignedVehicles: Vehicle[];
    assignedEquipment: Equipment[];
    destinationCoordinates: { lat: number; lng: number };
  } | null {
    const mission = this.getMissionById(missionId);
    if (!mission) return null;

    const incident = this.getIncidentById(mission.assignedIncidentId);
    const assignedTeams = mission.assignedTeamIds
      .map((tId) => this.getTeamById(tId))
      .filter((t): t is Team => t !== null);
    const assignedVehicles = mission.assignedVehicleIds
      .map((vId) => this.getVehicleById(vId))
      .filter((v): v is Vehicle => v !== null);
    const assignedEquipment = mission.assignedEquipmentIds
      .map((eqId) => this.getEquipmentById(eqId))
      .filter((e): e is Equipment => e !== null);

    return {
      mission,
      incident,
      assignedTeams,
      assignedVehicles,
      assignedEquipment,
      destinationCoordinates: mission.coordinates,
    };
  }

  /**
   * Prepares complete relational subgraph for a given team (used for automatic UI highlighting).
   */
  public getRelatedAssetsForTeam(teamId: string): {
    team: Team | null;
    mission: Mission | null;
    incident: Incident | null;
    vehicle: Vehicle | null;
    equipmentList: Equipment[];
    shelter: Shelter | null;
    hospital: Hospital | null;
    alerts: Alert[];
    personnelList: Personnel[];
  } {
    const team = this.getTeamById(teamId);
    if (!team) {
      return {
        team: null,
        mission: null,
        incident: null,
        vehicle: null,
        equipmentList: [],
        shelter: null,
        hospital: null,
        alerts: [],
        personnelList: [],
      };
    }

    const mission = team.currentMissionId ? this.getMissionById(team.currentMissionId) : null;
    const incident = team.assignedIncidentId ? this.getIncidentById(team.assignedIncidentId) : null;
    const vehicle = team.assignedVehicleId ? this.getVehicleById(team.assignedVehicleId) : null;
    const equipmentList = team.assignedEquipmentIds
      .map((eqId) => this.getEquipmentById(eqId))
      .filter((e): e is Equipment => e !== null);
    const shelter = team.assignedShelterId ? this.getShelterById(team.assignedShelterId) : null;
    const hospital = team.assignedHospitalId ? this.getHospitalById(team.assignedHospitalId) : null;
    const alerts = incident
      ? incident.generatedAlertIds
          .map((altId) => this.getAlertById(altId))
          .filter((a): a is Alert => a !== null)
      : [];
    const personnelList = team.members
      .map((pId) => this.getPersonnelById(pId))
      .filter((p): p is Personnel => p !== null);

    return {
      team,
      mission,
      incident,
      vehicle,
      equipmentList,
      shelter,
      hospital,
      alerts,
      personnelList,
    };
  }
}

// Export singleton class instance as primary public API
export const resourceService = new ResourceServiceClass();
export default resourceService;

// ============================================================================
// STANDALONE FUNCTIONAL WRAPPERS (Enables clean destructuring across components)
// ============================================================================

// Incidents
export const getIncidents = () => resourceService.getIncidents();
export const getIncidentById = (id: string) => resourceService.getIncidentById(id);
export const getActiveIncidents = () => resourceService.getActiveIncidents();
export const getCriticalIncidents = () => resourceService.getCriticalIncidents();
export const searchIncidents = (query: string) => resourceService.searchIncidents(query);
export const sortIncidentsBySeverity = (order?: 'asc' | 'desc') => resourceService.sortIncidentsBySeverity(order);
export const sortIncidentsByLastUpdated = () => resourceService.sortIncidentsByLastUpdated();

// Teams
export const getTeams = () => resourceService.getTeams();
export const getTeamById = (id: string) => resourceService.getTeamById(id);
export const getAvailableTeams = () => resourceService.getAvailableTeams();
export const getBusyTeams = () => resourceService.getBusyTeams();
export const getTeamsByStatus = (status: Team['status']) => resourceService.getTeamsByStatus(status);
export const searchTeams = (query: string) => resourceService.searchTeams(query);
export const sortTeamsByReadiness = (order?: 'asc' | 'desc') => resourceService.sortTeamsByReadiness(order);
export const sortTeamsByEta = () => resourceService.sortTeamsByEta();

// Missions
export const getMissions = () => resourceService.getMissions();
export const getMissionById = (id: string) => resourceService.getMissionById(id);
export const getMission = (id: string) => resourceService.getMission(id);
export const getMissionByIncident = (incidentId: string) => resourceService.getMissionByIncident(incidentId);
export const searchMissions = (query: string) => resourceService.searchMissions(query);

// Vehicles
export const getVehicles = () => resourceService.getVehicles();
export const getVehicleById = (id: string) => resourceService.getVehicleById(id);
export const getAvailableVehicles = () => resourceService.getAvailableVehicles();
export const getVehiclesByStatus = (status: Vehicle['status']) => resourceService.getVehiclesByStatus(status);
export const searchVehicles = (query: string) => resourceService.searchVehicles(query);

// Shelters
export const getShelters = () => resourceService.getShelters();
export const getShelterById = (id: string) => resourceService.getShelterById(id);
export const getAvailableShelters = () => resourceService.getAvailableShelters();
export const searchShelters = (query: string) => resourceService.searchShelters(query);
export const sortSheltersByCapacity = (order?: 'asc' | 'desc') => resourceService.sortSheltersByCapacity(order);

// Hospitals
export const getHospitals = () => resourceService.getHospitals();
export const getHospitalById = (id: string) => resourceService.getHospitalById(id);
export const getHospitalsWithIcu = () => resourceService.getHospitalsWithIcu();
export const searchHospitals = (query: string) => resourceService.searchHospitals(query);

// Personnel
export const getPersonnel = () => resourceService.getPersonnel();
export const getPersonnelById = (id: string) => resourceService.getPersonnelById(id);
export const getPersonnelByTeam = (teamId: string) => resourceService.getPersonnelByTeam(teamId);
export const searchPersonnel = (query: string) => resourceService.searchPersonnel(query);

// Equipment
export const getEquipment = () => resourceService.getEquipment();
export const getEquipmentById = (id: string) => resourceService.getEquipmentById(id);
export const getEquipmentByTeam = (teamId: string) => resourceService.getEquipmentByTeam(teamId);
export const searchEquipment = (query: string) => resourceService.searchEquipment(query);

// Alerts
export const getAlerts = () => resourceService.getAlerts();
export const getAlertById = (id: string) => resourceService.getAlertById(id);
export const getAlertsByIncident = (incidentId: string) => resourceService.getAlertsByIncident(incidentId);
export const searchAlerts = (query: string) => resourceService.searchAlerts(query);

// Simulation Actions
export const dispatchTeam = (teamId: string, missionId?: string, incidentId?: string) =>
  resourceService.dispatchTeam(teamId, missionId, incidentId);
export const assignMission = (teamId: string, missionId: string) =>
  resourceService.assignMission(teamId, missionId);
export const completeMission = (missionId: string) => resourceService.completeMission(missionId);
export const updateTeamStatus = (teamId: string, status: Team['status']) =>
  resourceService.updateTeamStatus(teamId, status);
export const assignVehicle = (teamId: string, vehicleId: string) =>
  resourceService.assignVehicle(teamId, vehicleId);
export const assignEquipment = (teamId: string, equipmentId: string) =>
  resourceService.assignEquipment(teamId, equipmentId);
export const generateAlert = (input: string | Partial<Alert>) => resourceService.generateAlert(input);
export const resolveIncident = (incidentId: string) => resourceService.resolveIncident(incidentId);

// Lookup Helpers
export const getTeamWithVehicle = (teamId: string) => resourceService.getTeamWithVehicle(teamId);
export const getIncidentOverview = (incidentId: string) => resourceService.getIncidentOverview(incidentId);
export const getMissionDetails = (missionId: string) => resourceService.getMissionDetails(missionId);
export const getRelatedAssetsForTeam = (teamId: string) => resourceService.getRelatedAssetsForTeam(teamId);

// Synchronization & Event Listeners
export const syncIncidentFromReport = (report: any) => resourceService.syncIncidentFromReport(report);
export const resolveOrRejectIncidentFromReport = (report: any) => resourceService.resolveOrRejectIncidentFromReport(report);
export const subscribeToDataChanges = (listener: () => void) => resourceService.subscribe(listener);
export const notifyDataListeners = () => resourceService.notifyListeners();
