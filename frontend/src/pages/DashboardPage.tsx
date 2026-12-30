import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { tasksApi, requestsApi, offersApi, reputationApi } from '../api/client';
import { TaskItem, RequestItem, OfferItem, ReputationSummary } from '../types';
import { VerifiedBadge, StatusBadge, RequestTypeBadge } from '../components/Badges';
import {
  Sparkles,
  ArrowRight,
  CheckSquare,
  FileText,
  Handshake,
  Star,
  Users,
  Compass,
  PlusCircle,
  Clock,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { user, isVerified } = useAuth();

  const [activeTasks, setActiveTasks] = useState<TaskItem[]>([]);
  const [myRequests, setMyRequests] = useState<RequestItem[]>([]);
  const [reputation, setReputation] = useState<ReputationSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [tasksRes, reqsRes] = await Promise.all([
          tasksApi.findMine({ limit: 5 }).catch(() => ({ items: [], total: 0 })),
          requestsApi.findMine({ limit: 5 }).catch(() => ({ items: [], total: 0 })),
        ]);

        setActiveTasks(tasksRes.items || []);
        setMyRequests(reqsRes.items || []);

        if (user?.id) {
          const rep = await reputationApi.getReputation(user.id).catch(() => null);
          setReputation(rep);
        }
      } catch (err) {
        console.error('Failed to load dashboard data', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user?.id]);

  return (
    <div className="space-y-8 pb-10">
      {/* Welcome & Status Bar */}
      <div className="border-b border-[#111110]/15 pb-7 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-5">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#57534e]">
              Workspace
            </span>
            <VerifiedBadge status={user?.verification?.status || (isVerified ? 'VERIFIED' : user?.verificationStatus || 'UNVERIFIED')} />
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#111110] tracking-[-0.025em]">
            Hello, {user?.name || 'Student'}
          </h1>
          <p className="text-[#57534e] text-sm">
            {user?.verification?.college?.name
              ? `${user.verification.college.name}`
              : 'Campus peer network for MMR students'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/requests/new"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#111110] hover:bg-[#0f3835] text-[#f0ebe1] font-medium text-xs sm:text-sm transition"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Post Request</span>
          </Link>
          <Link
            to="/discover/students"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#111110]/20 hover:border-[#111110] text-[#111110] font-medium text-xs sm:text-sm transition"
          >
            <Users className="w-4 h-4" />
            <span>Find Peers</span>
          </Link>
        </div>
      </div>

      {/* Verification Notice Card if not verified */}
      {!isVerified && (
        <div className="bg-[#eae2d3] border border-[#111110]/10 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-full bg-[#0f3835]/10 text-[#0f3835] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#111110]">
                {user?.verification?.status === 'PENDING' || user?.verificationStatus === 'PENDING'
                  ? 'Student ID Verification Pending Review'
                  : 'Verify your College ID to Unlock Full Access'}
              </h3>
              <p className="text-sm text-[#3f3c37] mt-1 max-w-xl">
                {user?.verification?.status === 'PENDING' || user?.verificationStatus === 'PENDING'
                  ? 'Our admin team is validating your student credentials. You will be notified once approved.'
                  : 'College verification lets you post requests, send offers, and chat with peers across Mumbai campuses.'}
              </p>
            </div>
          </div>
          <Link
            to="/verification"
            className="px-5 py-2.5 rounded-full bg-[#0f3835] hover:bg-[#144743] text-[#f0ebe1] font-medium text-xs sm:text-sm shrink-0 transition"
          >
            {user?.verification?.status === 'PENDING' || user?.verificationStatus === 'PENDING' ? 'View Details' : 'Verify Now'}
          </Link>
        </div>
      )}

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#fbfaf6] rounded-2xl p-5 border border-[#111110]/10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#57534e]">
              Active Tasks
            </span>
            <CheckSquare className="w-4 h-4 text-[#0f3835]" />
          </div>
          <div className="text-3xl font-semibold text-[#111110] tabular-nums">
            {activeTasks.filter((t) => t.status === 'PENDING' || t.status === 'IN_PROGRESS').length}
          </div>
          <Link to="/tasks" className="text-xs font-medium text-[#0f3835] hover:underline mt-2 inline-block">
            View all tasks →
          </Link>
        </div>

        <div className="bg-[#fbfaf6] rounded-2xl p-5 border border-[#111110]/10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#57534e]">
              My Requests
            </span>
            <FileText className="w-4 h-4 text-[#0f3835]" />
          </div>
          <div className="text-3xl font-semibold text-[#111110] tabular-nums">{myRequests.length}</div>
          <Link to="/requests/mine" className="text-xs font-medium text-[#0f3835] hover:underline mt-2 inline-block">
            Manage requests →
          </Link>
        </div>

        <div className="bg-[#fbfaf6] rounded-2xl p-5 border border-[#111110]/10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#57534e]">
              Rating
            </span>
            <Star className="w-4 h-4 text-[#111110]" />
          </div>
          <div className="text-3xl font-semibold text-[#111110] tabular-nums">
            {reputation?.averageRating ? reputation.averageRating.toFixed(1) : '5.0'}
            <span className="text-xs text-[#57534e] font-normal ml-1">/ 5.0</span>
          </div>
          <span className="text-xs text-[#57534e] mt-2 inline-block">
            {reputation?.totalRatings || 0} peer review{(reputation?.totalRatings || 0) === 1 ? '' : 's'}
          </span>
        </div>

        <div className="bg-[#fbfaf6] rounded-2xl p-5 border border-[#111110]/10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#57534e]">
              Reliability
            </span>
            <Sparkles className="w-4 h-4 text-[#0f3835]" />
          </div>
          <div className="text-3xl font-semibold text-[#111110] tabular-nums">
            {reputation?.reliabilityScore ? Math.round(reputation.reliabilityScore) : 100}%
          </div>
          <span className="text-xs text-[#57534e] mt-2 inline-block">
            {reputation?.completedTasksCount || 0} tasks completed
          </span>
        </div>
      </div>

      {/* Main Two-Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Collaboration Tasks */}
        <div className="bg-[#fbfaf6] rounded-2xl p-6 border border-[#111110]/10 space-y-4">
          <div className="flex items-center justify-between border-b border-[#111110]/10 pb-4">
            <div className="flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-[#0f3835]" />
              <h2 className="text-lg font-semibold text-[#111110]">Active Collaborations</h2>
            </div>
            <Link to="/tasks" className="text-xs font-medium text-[#57534e] hover:text-[#111110] transition">
              All Tasks →
            </Link>
          </div>

          {activeTasks.length === 0 ? (
            <div className="py-12 text-center text-[#57534e]">
              <CheckSquare className="w-9 h-9 mx-auto mb-2 opacity-25" />
              <p className="text-sm">No ongoing tasks yet.</p>
              <Link
                to="/discover/requests"
                className="mt-3 inline-block text-xs font-semibold text-[#0f3835] hover:underline"
              >
                Browse requests to offer help →
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[#111110]/10">
              {activeTasks.slice(0, 4).map((task) => (
                <Link
                  key={task.id}
                  to={`/tasks/${task.id}`}
                  className="block py-3.5 px-2 -mx-2 rounded-xl hover:bg-[#111110]/[0.03] transition"
                >
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <span className="text-sm font-semibold text-[#111110] truncate">
                      {task.request?.title || 'Collaboration Task'}
                    </span>
                    <StatusBadge status={task.status} />
                  </div>
                  <div className="text-xs text-[#57534e] flex items-center justify-between">
                    <span>
                      {task.requesterId === user?.id
                        ? `Helper: ${task.helper?.name || 'Peer'}`
                        : `Requester: ${task.requester?.name || 'Peer'}`}
                    </span>
                    <span className="font-medium text-[#111110]">
                      {task.agreedPrice ? `₹${task.agreedPrice}` : 'Skill Swap'}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* My Open Requests */}
        <div className="bg-[#fbfaf6] rounded-2xl p-6 border border-[#111110]/10 space-y-4">
          <div className="flex items-center justify-between border-b border-[#111110]/10 pb-4">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#0f3835]" />
              <h2 className="text-lg font-semibold text-[#111110]">My Requests</h2>
            </div>
            <Link to="/requests/mine" className="text-xs font-medium text-[#57534e] hover:text-[#111110] transition">
              View All →
            </Link>
          </div>

          {myRequests.length === 0 ? (
            <div className="py-12 text-center text-[#57534e]">
              <FileText className="w-9 h-9 mx-auto mb-2 opacity-25" />
              <p className="text-sm">You haven't posted any requests yet.</p>
              <Link
                to="/requests/new"
                className="mt-3 inline-block text-xs font-semibold text-[#0f3835] hover:underline"
              >
                Create your first request →
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[#111110]/10">
              {myRequests.slice(0, 4).map((req) => (
                <Link
                  key={req.id}
                  to={`/requests/${req.id}`}
                  className="block py-3.5 px-2 -mx-2 rounded-xl hover:bg-[#111110]/[0.03] transition"
                >
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <span className="text-sm font-semibold text-[#111110] truncate">
                      {req.title}
                    </span>
                    <RequestTypeBadge type={req.type} />
                  </div>
                  <div className="text-xs text-[#57534e] flex items-center justify-between">
                    <span>{req.approximateArea || 'Mumbai Campus'}</span>
                    <span className="font-medium text-[#0f3835]">
                      {req._count?.offers || req.offers?.length || 0} offer(s)
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
