import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../../firebaseConfig';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { FiArrowLeft, FiActivity, FiUsers, FiDownload, FiMail, FiGlobe, FiCpu, FiCompass } from 'react-icons/fi';

interface AnalyticsEvent {
  id: string;
  eventName: string;
  visitorId: string;
  timestamp: any;
  device: string;
  browser: string;
  os: string;
  language: string;
  screenResolution: string;
  referrer: string;
  timezone: string;
  path: string;
  ip?: string;
  city?: string;
  country?: string;
  email?: string;
  params?: Record<string, any>;
}

export default function AdminAnalytics() {
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadAnalyticsData();
  }, []);

  const loadAnalyticsData = async () => {
    try {
      setLoading(true);
      // Fetch last 1000 events to do robust client-side aggregation
      const q = query(collection(db, 'analytics_events'), orderBy('timestamp', 'desc'), limit(1000));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as AnalyticsEvent[];
      setEvents(data);
    } catch (err: any) {
      console.error('Failed to load analytics:', err);
      setError(err.message || 'Failed to fetch analytics events.');
    } finally {
      setLoading(false);
    }
  };

  // 1. Core KPIs
  const totalEvents = events.length;
  const uniqueVisitors = new Set(events.map((e) => e.visitorId)).size;
  const cvDownloads = events.filter((e) => e.eventName === 'resume_download').length;
  const contactSubmissions = events.filter((e) => e.eventName === 'contact_submit').length;

  // Helper for computing top lists
  const getFrequencyMap = (arr: string[]) => {
    const map: Record<string, number> = {};
    arr.forEach((val) => {
      if (val) map[val] = (map[val] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  };

  // 2. Breakdowns
  const browserBreakdown = getFrequencyMap(events.map((e) => e.browser)).slice(0, 5);
  const osBreakdown = getFrequencyMap(events.map((e) => e.os)).slice(0, 5);
  const deviceBreakdown = getFrequencyMap(events.map((e) => e.device)).slice(0, 5);
  
  // Geolocation
  const locationBreakdown = getFrequencyMap(
    events.map((e) => (e.country && e.city ? `${e.city}, ${e.country}` : e.country || ''))
  ).slice(0, 5);

  // Top Projects
  const projectList = events
    .filter((e) => e.eventName === 'project_open' && e.params?.projectName)
    .map((e) => e.params?.projectName as string);
  const topProjects = getFrequencyMap(projectList).slice(0, 5);

  // Top Blogs
  const blogList = events
    .filter((e) => e.eventName === 'blog_read' && e.params?.blogTitle)
    .map((e) => e.params?.blogTitle as string);
  const topBlogs = getFrequencyMap(blogList).slice(0, 5);

  // Format Date Helper
  const formatEventDate = (timestamp: any) => {
    if (!timestamp) return 'N/A';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleString();
  };

  return (
    <div className="min-h-screen bg-slate-900 p-6 text-slate-100">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-5">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/admin/dashboard')}
              className="p-2.5 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition-all cursor-pointer"
              title="Back to Dashboard"
            >
              <FiArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">Visitor Analytics</h1>
              <p className="text-slate-400 text-sm mt-0.5">Real-time engagement and interaction tracking</p>
            </div>
          </div>
          <button
            onClick={loadAnalyticsData}
            disabled={loading}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white font-semibold rounded-xl transition-all cursor-pointer shadow-lg shadow-blue-900/20"
          >
            {loading ? 'Refreshing...' : 'Refresh Data'}
          </button>
        </div>

        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex flex-col justify-center items-center h-96 space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            <p className="text-slate-400 text-sm">Aggregating analytics events...</p>
          </div>
        ) : (
          <>
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 flex items-center justify-between shadow-xl">
                <div>
                  <p className="text-slate-400 text-sm font-semibold uppercase tracking-wider">Total Hits</p>
                  <h3 className="text-3xl font-bold text-white mt-1">{totalEvents}</h3>
                </div>
                <div className="p-4 bg-blue-500/10 text-blue-400 rounded-2xl">
                  <FiActivity size={24} />
                </div>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 flex items-center justify-between shadow-xl">
                <div>
                  <p className="text-slate-400 text-sm font-semibold uppercase tracking-wider">Unique Visitors</p>
                  <h3 className="text-3xl font-bold text-white mt-1">{uniqueVisitors}</h3>
                </div>
                <div className="p-4 bg-purple-500/10 text-purple-400 rounded-2xl">
                  <FiUsers size={24} />
                </div>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 flex items-center justify-between shadow-xl">
                <div>
                  <p className="text-slate-400 text-sm font-semibold uppercase tracking-wider">CV Downloads</p>
                  <h3 className="text-3xl font-bold text-white mt-1">{cvDownloads}</h3>
                </div>
                <div className="p-4 bg-emerald-500/10 text-emerald-400 rounded-2xl">
                  <FiDownload size={24} />
                </div>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 flex items-center justify-between shadow-xl">
                <div>
                  <p className="text-slate-400 text-sm font-semibold uppercase tracking-wider">Submissions</p>
                  <h3 className="text-3xl font-bold text-white mt-1">{contactSubmissions}</h3>
                </div>
                <div className="p-4 bg-orange-500/10 text-orange-400 rounded-2xl">
                  <FiMail size={24} />
                </div>
              </div>
            </div>

            {/* Visual Breakdowns and Lists */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Top Projects */}
              <div className="bg-slate-800/40 border border-slate-800 rounded-2xl p-6 shadow-xl">
                <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-blue-500 rounded-full"></span> Top Opened Projects
                </h3>
                {topProjects.length === 0 ? (
                  <p className="text-slate-500 text-sm text-center py-6">No project clicks recorded yet.</p>
                ) : (
                  <div className="space-y-4">
                    {topProjects.map(([name, count], index) => {
                      const percentage = Math.round((count / (topProjects[0][1] || 1)) * 100);
                      return (
                        <div key={index} className="space-y-1.5">
                          <div className="flex justify-between text-sm">
                            <span className="font-semibold text-slate-200">{name}</span>
                            <span className="text-slate-400">{count} clicks</span>
                          </div>
                          <div className="w-full bg-slate-900 rounded-full h-2">
                            <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${percentage}%` }}></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Top Blogs */}
              <div className="bg-slate-800/40 border border-slate-800 rounded-2xl p-6 shadow-xl">
                <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-purple-500 rounded-full"></span> Top Read Blogs
                </h3>
                {topBlogs.length === 0 ? (
                  <p className="text-slate-500 text-sm text-center py-6">No blog views recorded yet.</p>
                ) : (
                  <div className="space-y-4">
                    {topBlogs.map(([title, count], index) => {
                      const percentage = Math.round((count / (topBlogs[0][1] || 1)) * 100);
                      return (
                        <div key={index} className="space-y-1.5">
                          <div className="flex justify-between text-sm">
                            <span className="font-semibold text-slate-200 truncate max-w-[80%]">{title}</span>
                            <span className="text-slate-400">{count} reads</span>
                          </div>
                          <div className="w-full bg-slate-900 rounded-full h-2">
                            <div className="bg-purple-500 h-2 rounded-full" style={{ width: `${percentage}%` }}></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Device and OS Breakdown */}
              <div className="bg-slate-800/40 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <FiCpu className="text-cyan-400" /> Device & OS Breakdown
                  </h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Operating System</h4>
                      <div className="space-y-2">
                        {osBreakdown.map(([osName, count]) => (
                          <div key={osName} className="flex justify-between text-sm border-b border-slate-800/50 pb-1.5">
                            <span className="text-slate-300">{osName}</span>
                            <span className="font-semibold text-white">{count}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Device Type</h4>
                      <div className="space-y-2">
                        {deviceBreakdown.map(([devName, count]) => (
                          <div key={devName} className="flex justify-between text-sm border-b border-slate-800/50 pb-1.5">
                            <span className="text-slate-300">{devName}</span>
                            <span className="font-semibold text-white">{count}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Location & Browser Breakdown */}
              <div className="bg-slate-800/40 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <FiGlobe className="text-emerald-400" /> Location & Browsers
                  </h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Top Locations</h4>
                      <div className="space-y-2">
                        {locationBreakdown.length === 0 ? (
                          <p className="text-slate-500 text-xs">No location data.</p>
                        ) : (
                          locationBreakdown.map(([loc, count]) => (
                            <div key={loc} className="flex justify-between text-sm border-b border-slate-800/50 pb-1.5">
                              <span className="text-slate-300 truncate max-w-[75%]">{loc}</span>
                              <span className="font-semibold text-white">{count}</span>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Top Browsers</h4>
                      <div className="space-y-2">
                        {browserBreakdown.map(([bName, count]) => (
                          <div key={bName} className="flex justify-between text-sm border-b border-slate-800/50 pb-1.5">
                            <span className="text-slate-300">{bName}</span>
                            <span className="font-semibold text-white">{count}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Event Logs Table */}
            <div className="bg-slate-800/40 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
              <div className="p-6 border-b border-slate-800">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <FiCompass className="text-blue-400" /> Recent Event Logs
                </h3>
                <p className="text-slate-400 text-xs mt-1">Listing up to 1000 latest client activity interactions</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-900/60 border-b border-slate-800 text-slate-400">
                      <th className="p-4 font-semibold">Event</th>
                      <th className="p-4 font-semibold">Visitor Details / Device</th>
                      <th className="p-4 font-semibold">Location (IP)</th>
                      <th className="p-4 font-semibold">Referrer / Page</th>
                      <th className="p-4 font-semibold text-right">Timestamp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {events.map((event) => (
                      <tr key={event.id} className="hover:bg-slate-800/30 transition-colors">
                        <td className="p-4">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                            event.eventName === 'contact_submit' 
                              ? 'bg-orange-500/10 text-orange-400' 
                              : event.eventName === 'resume_download'
                              ? 'bg-emerald-500/10 text-emerald-400'
                              : event.eventName === 'project_open'
                              ? 'bg-blue-500/10 text-blue-400'
                              : event.eventName === 'blog_read'
                              ? 'bg-purple-500/10 text-purple-400'
                              : 'bg-slate-700/10 text-slate-400'
                          }`}>
                            {event.eventName.replace('_', ' ')}
                          </span>
                          {event.isAdmin && (
                            <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-extrabold uppercase tracking-wider">
                              Admin
                            </span>
                          )}
                          {event.email && (
                            <div className="text-xs text-slate-400 mt-1 font-medium select-all">
                              ✉️ {event.email}
                            </div>
                          )}
                        </td>
                        <td className="p-4 space-y-0.5">
                          <div className="font-semibold text-slate-200">
                            {event.os} • {event.browser}
                          </div>
                          <div className="text-xs text-slate-400">
                            {event.device} ({event.screenResolution})
                          </div>
                        </td>
                        <td className="p-4 space-y-0.5">
                          <div className="font-semibold text-slate-200">
                            {event.city && event.country ? `${event.city}, ${event.country}` : 'Unknown Location'}
                          </div>
                          <div className="text-xs text-slate-500 select-all">
                            IP: {event.ip || 'Unknown'}
                          </div>
                        </td>
                        <td className="p-4 space-y-0.5">
                          <div className="text-slate-300 max-w-[200px] truncate" title={event.path}>
                            Path: {event.path}
                          </div>
                          <div className="text-xs text-slate-500 truncate max-w-[200px]" title={event.referrer}>
                            Ref: {event.referrer}
                          </div>
                        </td>
                        <td className="p-4 text-right text-slate-400 text-xs whitespace-nowrap">
                          {formatEventDate(event.timestamp)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
