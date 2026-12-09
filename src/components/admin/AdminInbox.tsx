import React, { useState, useEffect } from 'react';
import { useMockStore } from '../../data/mockStore';
import { Inquiry, InquiryMessage, InquiryStatus } from '../../types';
import {
  Search,
  Mail,
  Send,
  User,
  Building,
  Phone,
  Calendar,
  Clock,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Archive,
  RotateCcw,
  ArrowLeft,
  MessageSquare,
  Sparkles,
  Info,
} from 'lucide-react';

export const AdminInbox: React.FC = () => {
  const {
    inquiries,
    selectedInquiryId,
    setSelectedInquiryId,
    markInquiryRead,
    closeInquiry,
    reopenInquiry,
    sendInquiryReply,
    adminUser,
  } = useMockStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterTab, setFilterTab] = useState<'all' | 'needs_reply' | 'closed'>('all');
  const [replyText, setReplyText] = useState('');
  const [senderName, setSenderName] = useState<'Thomas' | 'Lin'>('Thomas');
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [sendSuccess, setSendSuccess] = useState(false);
  const [emailServiceConfigured, setEmailServiceConfigured] = useState<boolean | null>(null);
  const [emailServiceError, setEmailServiceError] = useState<string | null>(null);

  // Check backend email service status
  useEffect(() => {
    fetch('/api/email/status')
      .then((res) => res.json())
      .then((data) => {
        setEmailServiceConfigured(Boolean(data.configured));
      })
      .catch(() => {
        setEmailServiceConfigured(false);
        setEmailServiceError('Could not verify server email service connectivity.');
      });
  }, []);

  // Update default sender according to current logged in admin
  useEffect(() => {
    if (adminUser?.name === 'Lin') {
      setSenderName('Lin');
    } else {
      setSenderName('Thomas');
    }
  }, [adminUser]);

  // Find currently selected inquiry
  const selectedInquiry = inquiries.find((i) => i.id === selectedInquiryId) || inquiries[0] || null;

  // Mark inquiry as read when opened (without marking as replied)
  useEffect(() => {
    if (selectedInquiry && !selectedInquiry.isRead) {
      markInquiryRead(selectedInquiry.id);
    }
  }, [selectedInquiry?.id]);

  // Filter and search logic
  const filteredInquiries = inquiries.filter((inquiry) => {
    // Filter tab
    if (filterTab === 'needs_reply' && inquiry.status !== 'new') return false;
    if (filterTab === 'closed' && inquiry.status !== 'closed') return false;

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = inquiry.customerName.toLowerCase().includes(q);
      const matchCompany = (inquiry.company || '').toLowerCase().includes(q);
      const matchEmail = inquiry.email.toLowerCase().includes(q);
      const matchMessage = inquiry.message.toLowerCase().includes(q);
      const matchServices = inquiry.services.some((s) => s.toLowerCase().includes(q));
      if (!matchName && !matchCompany && !matchEmail && !matchMessage && !matchServices) {
        return false;
      }
    }

    return true;
  });

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInquiry || !replyText.trim()) return;

    setIsSending(true);
    setSendError(null);
    setSendSuccess(false);

    try {
      await sendInquiryReply(selectedInquiry.id, {
        senderName,
        content: replyText.trim(),
      });
      // Clear draft ONLY on success
      setReplyText('');
      setSendSuccess(true);
      setTimeout(() => setSendSuccess(false), 4000);
    } catch (err: unknown) {
      // PRESERVE draft if sending fails
      const msg = err instanceof Error ? err.message : 'Failed to deliver reply email.';
      setSendError(msg);
    } finally {
      setIsSending(false);
    }
  };

  const getStatusBadge = (status: InquiryStatus) => {
    switch (status) {
      case 'new':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#E9653B]/10 text-[#E9653B] border border-[#E9653B]/20">
            Needs reply
          </span>
        );
      case 'replied':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#3E6665]/10 text-[#3E6665] border border-[#3E6665]/20">
            Replied
          </span>
        );
      case 'closed':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-stone-100 text-[#8A908D] border border-stone-200">
            Closed
          </span>
        );
    }
  };

  const formatTimestamp = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return isoString;
    }
  };

  return (
    <div className="flex-1 bg-[#FAF8F4] overflow-hidden flex flex-col min-h-[calc(100vh-64px)]">
      <div className="max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex-1 flex flex-col">
        {/* Email Service Configuration Notice if pending */}
        {emailServiceConfigured === false && (
          <div className="mb-4 p-3.5 bg-amber-50 border border-amber-200 rounded-[8px] flex items-start gap-3 text-xs text-amber-900">
            <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <span className="font-semibold">Email Service Setup Notice: </span>
              Inquiries are securely received and stored in your persistent database. To dispatch live outgoing emails from <code className="bg-amber-100/60 px-1 py-0.2 rounded font-mono">thomas@ls-media.es</code>, provide SMTP credentials or a Resend API key in server environment settings. Drafts are safely preserved.
            </div>
          </div>
        )}

        {/* Master-Detail Layout */}
        <div className="bg-white border border-[#E4DED5] rounded-[10px] shadow-2xs flex-1 flex flex-col lg:flex-row overflow-hidden min-h-[620px]">
          {/* ========================================================================= */}
          {/* LEFT PANEL: INQUIRY LIST */}
          {/* ========================================================================= */}
          <div
            className={`w-full lg:w-96 xl:w-[420px] border-r border-[#E4DED5] flex flex-col bg-white shrink-0 ${
              selectedInquiryId ? 'hidden lg:flex' : 'flex'
            }`}
          >
            {/* Search Bar */}
            <div className="p-4 border-b border-[#E4DED5] bg-stone-50/50">
              <div className="relative">
                <Search className="w-4 h-4 text-[#8A908D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search inquiries, name, company, email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2 bg-white border border-[#E4DED5] rounded-[6px] text-xs text-[#253331] placeholder-[#8A908D] focus:outline-hidden focus:border-[#253331]"
                />
              </div>

              {/* Filter Tabs: All, Needs reply, Closed */}
              <div className="flex items-center gap-1 mt-3">
                <button
                  type="button"
                  onClick={() => setFilterTab('all')}
                  className={`px-3 py-1 rounded-[6px] text-xs font-semibold transition-colors cursor-pointer ${
                    filterTab === 'all'
                      ? 'bg-[#253331] text-white'
                      : 'text-[#5E6461] hover:bg-[#FAF8F4] hover:text-[#253331]'
                  }`}
                >
                  All ({inquiries.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterTab('needs_reply')}
                  className={`px-3 py-1 rounded-[6px] text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                    filterTab === 'needs_reply'
                      ? 'bg-[#253331] text-white'
                      : 'text-[#5E6461] hover:bg-[#FAF8F4] hover:text-[#253331]'
                  }`}
                >
                  <span>Needs reply</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#E9653B] text-white">
                    {inquiries.filter((i) => i.status === 'new').length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setFilterTab('closed')}
                  className={`px-3 py-1 rounded-[6px] text-xs font-semibold transition-colors cursor-pointer ${
                    filterTab === 'closed'
                      ? 'bg-[#253331] text-white'
                      : 'text-[#5E6461] hover:bg-[#FAF8F4] hover:text-[#253331]'
                  }`}
                >
                  Closed ({inquiries.filter((i) => i.status === 'closed').length})
                </button>
              </div>
            </div>

            {/* Inquiries Scroll List */}
            <div className="flex-1 overflow-y-auto divide-y divide-[#E4DED5]/60">
              {filteredInquiries.length === 0 ? (
                <div className="p-8 text-center text-[#5E6461] text-xs space-y-2">
                  <Mail className="w-8 h-8 text-[#8A908D] mx-auto opacity-50" />
                  <p className="font-semibold text-[#253331]">No inquiries found</p>
                  <p>Try adjusting your search query or filter criteria.</p>
                </div>
              ) : (
                filteredInquiries.map((inquiry) => {
                  const isSelected = selectedInquiry?.id === inquiry.id;
                  const isUnread = !inquiry.isRead;

                  return (
                    <button
                      key={inquiry.id}
                      type="button"
                      onClick={() => {
                        setSelectedInquiryId(inquiry.id);
                        if (!inquiry.isRead) markInquiryRead(inquiry.id);
                      }}
                      className={`w-full p-4 text-left transition-colors cursor-pointer relative flex flex-col gap-1.5 ${
                        isSelected
                          ? 'bg-[#FAF8F4] border-l-3 border-[#253331]'
                          : 'hover:bg-stone-50/80 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          {isUnread && (
                            <span
                              className="w-2 h-2 rounded-full bg-[#E9653B] shrink-0"
                              title="Unread message"
                            />
                          )}
                          <span
                            className={`text-sm truncate text-[#253331] ${
                              isUnread ? 'font-bold' : 'font-semibold'
                            }`}
                          >
                            {inquiry.customerName}
                          </span>
                        </div>
                        <span className="text-[11px] text-[#8A908D] shrink-0">
                          {formatTimestamp(inquiry.createdAt)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-[#5E6461]">
                        <span className="truncate">
                          {inquiry.company ? inquiry.company : 'Direct Client'}
                        </span>
                        <span className="text-[#E4DED5]">&bull;</span>
                        <span className="text-[11px] text-[#3E6665] font-medium shrink-0">
                          To {inquiry.recipient === 'lin' ? 'Lin' : 'Thomas'}
                        </span>
                      </div>

                      {/* Excerpt */}
                      <p className="text-xs text-[#5E6461] line-clamp-2 leading-relaxed mt-0.5">
                        {inquiry.message}
                      </p>

                      <div className="flex items-center justify-between gap-2 pt-1 mt-0.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {inquiry.services.slice(0, 1).map((s) => (
                            <span
                              key={s}
                              className="text-[10px] px-1.5 py-0.5 rounded bg-stone-100 text-[#5E6461]"
                            >
                              {s}
                            </span>
                          ))}
                          {inquiry.services.length > 1 && (
                            <span className="text-[10px] text-[#8A908D]">
                              +{inquiry.services.length - 1} more
                            </span>
                          )}
                        </div>
                        {getStatusBadge(inquiry.status)}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* ========================================================================= */}
          {/* RIGHT PANEL: SELECTED INQUIRY, THREAD & COMPOSER */}
          {/* ========================================================================= */}
          {selectedInquiry ? (
            <div
              className={`flex-1 flex flex-col bg-white overflow-hidden ${
                selectedInquiryId ? 'flex' : 'hidden lg:flex'
              }`}
            >
              {/* Detail Header & Action Bar */}
              <div className="p-4 sm:p-5 border-b border-[#E4DED5] bg-white flex flex-wrap items-center justify-between gap-3 sticky top-0 z-10">
                <div className="flex items-center gap-3">
                  {/* Mobile Back Button */}
                  <button
                    type="button"
                    onClick={() => setSelectedInquiryId(null)}
                    className="lg:hidden p-1.5 -ml-1 text-[#5E6461] hover:text-[#253331] hover:bg-[#FAF8F4] rounded-[6px] transition-colors cursor-pointer"
                    title="Back to inquiry list"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>

                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-['Josefin_Sans',sans-serif] text-lg font-semibold text-[#253331]">
                        {selectedInquiry.customerName}
                      </h2>
                      <span className="font-mono text-[11px] text-[#8A908D] bg-stone-100 px-1.5 py-0.5 rounded border border-[#E4DED5]">
                        {selectedInquiry.inquiryCode}
                      </span>
                      {getStatusBadge(selectedInquiry.status)}
                    </div>
                    <p className="text-xs text-[#5E6461] mt-0.5">
                      {selectedInquiry.company || 'Direct Client'} &bull; Received{' '}
                      {formatTimestamp(selectedInquiry.createdAt)}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  {selectedInquiry.status !== 'closed' ? (
                    <button
                      type="button"
                      onClick={() => closeInquiry(selectedInquiry.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] text-xs font-semibold text-[#5E6461] hover:text-[#253331] hover:bg-[#FAF8F4] border border-[#E4DED5] transition-colors cursor-pointer"
                      title="Close conversation"
                    >
                      <Archive className="w-3.5 h-3.5" />
                      <span>Close conversation</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => reopenInquiry(selectedInquiry.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] text-xs font-semibold text-[#3E6665] hover:bg-[#3E6665]/10 border border-[#3E6665]/30 transition-colors cursor-pointer"
                      title="Reopen conversation"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reopen conversation</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Scrollable Conversation Content */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 bg-stone-50/30">
                {/* 1. Customer Submitted Details Card (Prominent at top) */}
                <div className="bg-white rounded-[10px] border border-[#E4DED5] p-5 shadow-2xs space-y-4">
                  <div className="flex items-center justify-between border-b border-[#E4DED5]/60 pb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#3E6665]">
                      Customer Project Specifications
                    </span>
                    <span className="text-xs text-[#8A908D] flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      Turnaround: <strong>{selectedInquiry.desiredTimeline}</strong>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="text-[#8A908D] block mb-0.5">Email</span>
                      <a
                        href={`mailto:${selectedInquiry.email}`}
                        className="font-medium text-[#253331] hover:text-[#E9653B] underline decoration-[#E4DED5] hover:decoration-[#E9653B]"
                      >
                        {selectedInquiry.email}
                      </a>
                    </div>

                    <div>
                      <span className="text-[#8A908D] block mb-0.5">Phone / WhatsApp</span>
                      {selectedInquiry.phone ? (
                        <a
                          href={`tel:${selectedInquiry.phone}`}
                          className="font-medium text-[#253331] hover:text-[#E9653B]"
                        >
                          {selectedInquiry.phone}
                        </a>
                      ) : (
                        <span className="text-[#8A908D] italic">None provided</span>
                      )}
                    </div>

                    <div>
                      <span className="text-[#8A908D] block mb-0.5">Assigned Contact Person</span>
                      <span className="font-semibold text-[#253331]">
                        {selectedInquiry.recipient === 'lin'
                          ? 'Lin (Co-Founder & Head of Creative team)'
                          : 'Thomas (Co-Founder & Business Director)'}
                      </span>
                    </div>

                    <div className="sm:col-span-2">
                      <span className="text-[#8A908D] block mb-1">Requested Services</span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedInquiry.services.map((srv) => (
                          <span
                            key={srv}
                            className="px-2 py-0.5 bg-[#FAF8F4] text-[#253331] font-semibold border border-[#E4DED5] rounded text-[11px]"
                          >
                            {srv}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-[#8A908D] block mb-0.5">Cloud Asset Link</span>
                      {selectedInquiry.fileLink ? (
                        <a
                          href={selectedInquiry.fileLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#E9653B] hover:underline font-medium truncate max-w-[220px]"
                          title={selectedInquiry.fileLink}
                        >
                          <span className="truncate">{selectedInquiry.fileLink}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      ) : (
                        <span className="text-[#8A908D] italic">No cloud link provided</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* 2. Chronological Thread of Messages */}
                <div className="space-y-4">
                  <div className="text-center">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8A908D] bg-stone-100 px-3 py-1 rounded-full border border-[#E4DED5]">
                      Conversation History
                    </span>
                  </div>

                  {selectedInquiry.messages.map((msg, index) => {
                    const isCustomer = msg.senderType === 'customer';

                    return (
                      <div
                        key={msg.id || index}
                        className={`flex flex-col ${
                          isCustomer ? 'items-start' : 'items-end'
                        }`}
                      >
                        <div
                          className={`max-w-2xl rounded-[10px] p-4 text-xs leading-relaxed space-y-2 border shadow-2xs ${
                            isCustomer
                              ? 'bg-white border-[#E4DED5] text-[#253331]'
                              : 'bg-[#FAF8F4] border-[#3E6665]/20 text-[#253331]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-4 border-b border-[#E4DED5]/40 pb-1.5">
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`font-semibold ${
                                  isCustomer ? 'text-[#253331]' : 'text-[#3E6665]'
                                }`}
                              >
                                {msg.senderName}
                              </span>
                              <span className="text-[10px] text-[#8A908D]">
                                ({isCustomer ? 'Customer' : 'LS Media Team'})
                              </span>
                            </div>
                            <span className="text-[10px] text-[#8A908D]">
                              {formatTimestamp(msg.timestamp)}
                            </span>
                          </div>

                          <div className="whitespace-pre-wrap text-[13px] text-[#253331] font-normal leading-relaxed">
                            {msg.content}
                          </div>

                          <div className="pt-1 flex items-center justify-between text-[10px] text-[#8A908D]">
                            <span>
                              {isCustomer ? `From: ${msg.senderEmail}` : `From: thomas@ls-media.es`}
                            </span>
                            {!isCustomer && (
                              <span className="inline-flex items-center gap-1 text-[#3E6665] font-medium">
                                <CheckCircle2 className="w-3 h-3" />
                                Sent via email
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 3. Reply Composer (Bottom) */}
              <div className="p-4 sm:p-5 border-t border-[#E4DED5] bg-white">
                {sendSuccess && (
                  <div className="mb-3 p-3 bg-emerald-50 border border-emerald-200 rounded-[8px] text-xs text-emerald-800 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Reply sent successfully to {selectedInquiry.email}! Conversation status marked as Replied.</span>
                  </div>
                )}

                {sendError && (
                  <div className="mb-3 p-3 bg-red-50 border border-red-200 rounded-[8px] text-xs text-red-700 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Unable to dispatch email:</p>
                      <p>{sendError}</p>
                      <p className="mt-1 text-[11px] text-red-600">Your draft has been preserved below so no work is lost.</p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSendReply} className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#253331]">Reply as:</span>
                      <div className="inline-flex rounded-[6px] border border-[#E4DED5] p-0.5 bg-[#FAF8F4]">
                        <button
                          type="button"
                          onClick={() => setSenderName('Thomas')}
                          className={`px-2.5 py-1 rounded-[4px] text-xs font-semibold cursor-pointer transition-colors ${
                            senderName === 'Thomas'
                              ? 'bg-white text-[#253331] shadow-2xs'
                              : 'text-[#5E6461] hover:text-[#253331]'
                          }`}
                        >
                          Thomas (Co-Founder & Business Director)
                        </button>
                        <button
                          type="button"
                          onClick={() => setSenderName('Lin')}
                          className={`px-2.5 py-1 rounded-[4px] text-xs font-semibold cursor-pointer transition-colors ${
                            senderName === 'Lin'
                              ? 'bg-white text-[#253331] shadow-2xs'
                              : 'text-[#5E6461] hover:text-[#253331]'
                          }`}
                        >
                          Lin (Co-Founder & Head of Creative team)
                        </button>
                      </div>
                    </div>

                    <div className="text-[#8A908D] text-[11px]">
                      Customer will receive email at: <strong className="text-[#253331]">{selectedInquiry.email}</strong>
                    </div>
                  </div>

                  <div>
                    <textarea
                      rows={4}
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder={`Dear ${selectedInquiry.customerName},\n\nThank you for reaching out to LS Media regarding your project...`}
                      className="w-full p-3.5 bg-[#FAF8F4] border border-[#E4DED5] rounded-[8px] text-[13px] text-[#253331] placeholder-[#8A908D] focus:outline-hidden focus:border-[#253331] focus:bg-white transition-all resize-y"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] text-[#8A908D]">
                      Sender address: <code className="text-[#253331]">thomas@ls-media.es</code>
                    </span>

                    <button
                      type="submit"
                      disabled={isSending || !replyText.trim()}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#253331] hover:bg-[#1D2826] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-semibold rounded-[6px] transition-colors cursor-pointer shadow-xs"
                    >
                      {isSending ? (
                        <>
                          <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Sending reply...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Send reply</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center text-[#5E6461] space-y-3">
              <Mail className="w-12 h-12 text-[#8A908D] opacity-40" />
              <h3 className="font-['Josefin_Sans',sans-serif] text-lg font-semibold text-[#253331]">
                Select an inquiry
              </h3>
              <p className="text-xs max-w-sm">
                Choose an inquiry from the left panel to review client specifications, read the message history, or dispatch a direct email reply.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
