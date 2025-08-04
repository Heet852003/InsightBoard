import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { persist } from 'zustand/middleware';

// Define the time range type for filtering data
export type TimeRange = '24h' | '7d' | '30d' | '90d' | 'custom';

// Define the interface for the application state
interface AppState {
  // UI state
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  
  // Time range filter state
  timeRange: TimeRange;
  customDateRange: { start: Date | null; end: Date | null };
  setTimeRange: (range: TimeRange) => void;
  setCustomDateRange: (start: Date | null, end: Date | null) => void;
  
  // Dashboard state
  dashboardLoading: boolean;
  setDashboardLoading: (loading: boolean) => void;
  
  // Events page state
  eventsFilter: {
    search: string;
    eventType: string | null;
    userId: string | null;
    page: number;
    limit: number;
  };
  setEventsFilter: (filter: Partial<AppState['eventsFilter']>) => void;
  resetEventsFilter: () => void;
  
  // Funnels page state
  selectedFunnelId: string | null;
  setSelectedFunnelId: (id: string | null) => void;
  
  // Heatmaps page state
  selectedHeatmapId: string | null;
  setSelectedHeatmapId: (id: string | null) => void;
  
  // Custom dashboards page state
  selectedDashboardId: string | null;
  setSelectedDashboardId: (id: string | null) => void;
}

// Create the store with Zustand
const useStore = create<AppState>()(
  devtools(
    persist(
      (set) => ({
        // UI state
        sidebarOpen: true,
        setSidebarOpen: (open) => set({ sidebarOpen: open }),
        toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
        
        // Time range filter state
        timeRange: '7d',
        customDateRange: { start: null, end: null },
        setTimeRange: (range) => set({ timeRange: range }),
        setCustomDateRange: (start, end) => set({ customDateRange: { start, end } }),
        
        // Dashboard state
        dashboardLoading: false,
        setDashboardLoading: (loading) => set({ dashboardLoading: loading }),
        
        // Events page state
        eventsFilter: {
          search: '',
          eventType: null,
          userId: null,
          page: 1,
          limit: 10,
        },
        setEventsFilter: (filter) => set((state) => ({
          eventsFilter: { ...state.eventsFilter, ...filter }
        })),
        resetEventsFilter: () => set({
          eventsFilter: {
            search: '',
            eventType: null,
            userId: null,
            page: 1,
            limit: 10,
          }
        }),
        
        // Funnels page state
        selectedFunnelId: null,
        setSelectedFunnelId: (id) => set({ selectedFunnelId: id }),
        
        // Heatmaps page state
        selectedHeatmapId: null,
        setSelectedHeatmapId: (id) => set({ selectedHeatmapId: id }),
        
        // Custom dashboards page state
        selectedDashboardId: null,
        setSelectedDashboardId: (id) => set({ selectedDashboardId: id }),
      }),
      {
        name: 'insight-board-storage',
        partialize: (state) => ({
          // Only persist these values
          timeRange: state.timeRange,
          customDateRange: state.customDateRange,
          selectedFunnelId: state.selectedFunnelId,
          selectedHeatmapId: state.selectedHeatmapId,
          selectedDashboardId: state.selectedDashboardId,
        }),
      }
    )
  )
);

export default useStore;