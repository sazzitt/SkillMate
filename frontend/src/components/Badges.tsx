import React from 'react';
import { CheckCircle2, ShieldAlert, Clock, MapPin } from 'lucide-react';
import { VerificationStatus, RequestStatus, OfferStatus, TaskStatus, RequestType } from '../types';

export const VerifiedBadge: React.FC<{ status?: VerificationStatus; showText?: boolean }> = ({
  status = 'UNVERIFIED',
  showText = true,
}) => {
  if (status === 'VERIFIED') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#0f3835]/10 text-[#0f3835] border border-[#0f3835]/20">
        <CheckCircle2 className="w-3.5 h-3.5 text-[#0f3835]" />
        {showText && 'Verified Student'}
      </span>
    );
  }
  if (status === 'PENDING') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100/80 text-amber-900 border border-amber-900/15">
        <Clock className="w-3.5 h-3.5 text-amber-700" />
        {showText && 'Verification Pending'}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#111110]/[0.06] text-[#57534e] border border-[#111110]/10">
      <ShieldAlert className="w-3.5 h-3.5 text-[#57534e]" />
      {showText && 'Unverified'}
    </span>
  );
};

export const DistanceBadge: React.FC<{ distanceBand?: string; approximateArea?: string }> = ({
  distanceBand,
  approximateArea,
}) => {
  if (!distanceBand && !approximateArea) return null;
  return (
    <span className="inline-flex items-center gap-1 text-xs text-[#3f3c37] bg-[#111110]/[0.05] border border-[#111110]/10 px-2.5 py-0.5 rounded-full font-medium">
      <MapPin className="w-3 h-3 text-[#57534e]" />
      {approximateArea ? approximateArea : ''}
      {approximateArea && distanceBand ? ' • ' : ''}
      {distanceBand || ''}
    </span>
  );
};

export const RequestTypeBadge: React.FC<{ type: RequestType }> = ({ type }) => {
  switch (type) {
    case 'PAID':
      return (
        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#0f3835]/10 text-[#0f3835] border border-[#0f3835]/20">
          Paid Task
        </span>
      );
    case 'SKILL_EXCHANGE':
      return (
        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#111110] text-[#f0ebe1] border border-[#111110]">
          Skill Exchange
        </span>
      );
    case 'SOCIAL':
      return (
        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#e6dfd1] text-[#2b2620] border border-[#111110]/15">
          Study / Social
        </span>
      );
    default:
      return null;
  }
};

export const StatusBadge: React.FC<{ status: RequestStatus | OfferStatus | TaskStatus }> = ({ status }) => {
  const getStyle = () => {
    switch (status) {
      case 'OPEN':
      case 'PENDING':
        return 'bg-[#e6dfd1] text-[#2b2620] border-[#111110]/15';
      case 'MATCHED':
      case 'ACCEPTED':
      case 'IN_PROGRESS':
        return 'bg-amber-100/80 text-amber-900 border-amber-900/15';
      case 'COMPLETED':
        return 'bg-[#0f3835]/10 text-[#0f3835] border-[#0f3835]/20';
      case 'CLOSED':
      case 'DECLINED':
      case 'WITHDRAWN':
      case 'CANCELLED':
        return 'bg-[#111110]/[0.05] text-[#57534e] border-[#111110]/10';
      default:
        return 'bg-[#111110]/[0.05] text-[#3f3c37] border-[#111110]/10';
    }
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize ${getStyle()}`}>
      {status.toLowerCase().replace('_', ' ')}
    </span>
  );
};
