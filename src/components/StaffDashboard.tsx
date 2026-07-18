import React, { useState, useEffect } from 'react';
import { 
  Lock, Unlock, Shield, TrendingUp, Bed, Utensils, 
  Check, X, Clock, Edit, Trash2, Search, Filter, 
  Bell, Mail, MessageSquare, Settings, RefreshCw, 
  Sliders, Plus, ChevronRight, ExternalLink, FileText, 
  Phone, User, Calendar, CheckSquare, AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface Inquiry {
  id: string;
  refId: string;
  type: 'room' | 'table';
  guestName: string;
  email: string;
  phone: string;
  guestsCount: number;
  date: string;
  notes: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  staffNotes?: string;
  createdAt: string;
}

interface NotificationConfig {
  webhookEnabled: boolean;
  webhookUrl: string;
  emailjsEnabled: boolean;
  emailjsServiceId: string;
  emailjsTemplateId: string;
  emailjsPublicKey: string;
  emailjsReceiverEmail: string;
  defaultSmsTemplate: string;
}

const DEFAULT_NOTIF_CONFIG: NotificationConfig = {
  webhookEnabled: false,
  webhookUrl: '',
  emailjsEnabled: false,
  emailjsServiceId: '',
  emailjsTemplateId: '',
  emailjsPublicKey: '',
  emailjsReceiverEmail: '',
  defaultSmsTemplate: 'Dear {GUEST_NAME}, your Wubete Hotel reservation ({REF_ID}) for {DATE} is {STATUS}. Thank you!'
};

const SEED_INQUIRIES: Inquiry[] = [
  {
    id: 'seed-1',
    refId: 'WUB-RM-8241',
    type: 'room',
    guestName: 'Samuel Girmay',
    email: 'samg@gmail.com',
    phone: '0911234567',
    guestsCount: 2,
    date: '2026-08-05',
    notes: 'Requesting Deluxe Rift Valley Scenic Suite, early arrival if possible.',
    status: 'pending',
    staffNotes: 'Spoke on phone, waiting for double confirmation on suite availability.',
    createdAt: '2026-07-18T10:00:00Z'
  },
  {
    id: 'seed-2',
    refId: 'WUB-TB-4122',
    type: 'table',
    guestName: 'Helen Kidane',
    email: 'helen.k@yahoo.com',
    phone: '0922876543',
    guestsCount: 4,
    date: '2026-08-02',
    notes: 'Please pre-order 1kg Tere Siga raw beef cuts and rich Kitfo for our lunch table.',
    status: 'confirmed',
    staffNotes: 'Confirmed table 4 near the inner garden. Kitchen has the raw beef reservation.',
    createdAt: '2026-07-18T11:15:00Z'
  },
  {
    id: 'seed-3',
    refId: 'WUB-RM-1980',
    type: 'room',
    guestName: 'Lukas Berhanu',
    email: 'lukas@gmail.com',
    phone: '0930571112',
    guestsCount: 1,
    date: '2026-08-12',
    notes: 'Single room, quiet area away from the dining salon.',
    status: 'confirmed',
    staffNotes: 'Assigned room 104 in the east wing.',
    createdAt: '2026-07-17T14:20:00Z'
  },
  {
    id: 'seed-4',
    refId: 'WUB-TB-7762',
    type: 'table',
    guestName: 'Martha Tsige',
    email: 'martha@outlook.com',
    phone: '0944111222',
    guestsCount: 6,
    date: '2026-08-02',
    notes: 'Birthday dinner, prefers window table looking at forty springs reserves.',
    status: 'pending',
    staffNotes: '',
    createdAt: '2026-07-18T12:05:00Z'
  },
  {
    id: 'seed-5',
    refId: 'WUB-RM-3044',
    type: 'room',
    guestName: 'Thomas Jackson',
    email: 'thomas@gmail.com',
    phone: '0915555666',
    guestsCount: 3,
    date: '2026-08-20',
    notes: 'Standard Double Room with extra rolling bed.',
    status: 'cancelled',
    staffNotes: 'Guest cancelled due to change in itinerary. Travel dates moved.',
    createdAt: '2026-07-16T09:30:00Z'
  }
];

export default function StaffDashboard() {
  const [passcode, setPasscode] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');
  
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [notifConfig, setNotifConfig] = useState<NotificationConfig>(DEFAULT_NOTIF_CONFIG);
  
  // Filtering & Search
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'room' | 'table'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'confirmed' | 'cancelled'>('all');
  
  // Selected Inquiry for Detailed View/Editing
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [tempStaffNotes, setTempStaffNotes] = useState('');
  const [tempStatus, setTempStatus] = useState<'pending' | 'confirmed' | 'cancelled'>('pending');
  
  // Dashboard view tab
  const [dashTab, setDashTab] = useState<'inquiries' | 'settings' | 'logs'>('inquiries');
  
  // Notification history logs
  const [logs, setLogs] = useState<{ id: string; time: string; recipient: string; channel: string; message: string; success: boolean }[]>([]);

  // Load inquiries and settings from localStorage
  useEffect(() => {
    const savedInquiries = localStorage.getItem('wubete_inquiries');
    if (savedInquiries) {
      setInquiries(JSON.parse(savedInquiries));
    } else {
      localStorage.setItem('wubete_inquiries', JSON.stringify(SEED_INQUIRIES));
      setInquiries(SEED_INQUIRIES);
    }

    const savedConfig = localStorage.getItem('wubete_notif_config');
    if (savedConfig) {
      setNotifConfig(JSON.parse(savedConfig));
    }

    const savedLogs = localStorage.getItem('wubete_notif_logs');
    if (savedLogs) {
      setLogs(JSON.parse(savedLogs));
    }
  }, []);

  // Sync inquiries to localStorage helper
  const updateInquiriesInStorage = (newList: Inquiry[]) => {
    setInquiries(newList);
    localStorage.setItem('wubete_inquiries', JSON.stringify(newList));
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === '1111') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Incorrect passcode. Use default staff passcode (1111).');
    }
  };

  const handleUpdateInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInquiry) return;

    const originalStatus = selectedInquiry.status;
    const isStatusChanged = originalStatus !== tempStatus;

    const updated = inquiries.map(item => {
      if (item.id === selectedInquiry.id) {
        return {
          ...item,
          status: tempStatus,
          staffNotes: tempStaffNotes
        };
      }
      return item;
    });

    updateInquiriesInStorage(updated);
    
    // Auto-select the updated one to keep drawer matching
    const nextSelected = updated.find(item => item.id === selectedInquiry.id) || null;
    setSelectedInquiry(nextSelected);

    // Trigger Notification if Status changed and notification is configured
    if (isStatusChanged && nextSelected) {
      triggerAutomaticAlerts(nextSelected);
    }
  };

  const handleDeleteInquiry = (id: string) => {
    if (confirm('Are you sure you want to permanently delete this reservation inquiry?')) {
      const filtered = inquiries.filter(item => item.id !== id);
      updateInquiriesInStorage(filtered);
      setSelectedInquiry(null);
    }
  };

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('wubete_notif_config', JSON.stringify(notifConfig));
    alert('Notification parameters and API endpoints saved successfully.');
  };

  // Dispatch real notification alerts based on current settings
  const triggerAutomaticAlerts = async (inquiry: Inquiry) => {
    const formattedMsg = notifConfig.defaultSmsTemplate
      .replace('{GUEST_NAME}', inquiry.guestName)
      .replace('{REF_ID}', inquiry.refId)
      .replace('{DATE}', inquiry.date)
      .replace('{STATUS}', inquiry.status.toUpperCase());

    const logTime = new Date().toLocaleTimeString() + ' ' + new Date().toLocaleDateString();

    // 1. Webhook Post (Real fetch call if URL is provided)
    if (notifConfig.webhookEnabled && notifConfig.webhookUrl) {
      try {
        const payload = {
          content: `🔔 **Wubete Reservation Alert**`,
          embeds: [{
            title: `Reservation Updated: ${inquiry.refId}`,
            color: inquiry.status === 'confirmed' ? 3066993 : inquiry.status === 'cancelled' ? 15158332 : 15844367,
            fields: [
              { name: 'Guest', value: inquiry.guestName, inline: true },
              { name: 'Contact', value: inquiry.phone, inline: true },
              { name: 'Category', value: inquiry.type.toUpperCase(), inline: true },
              { name: 'Date Scheduled', value: inquiry.date, inline: true },
              { name: 'Total Guests', value: String(inquiry.guestsCount), inline: true },
              { name: 'Status', value: inquiry.status.toUpperCase(), inline: true },
              { name: 'Inquiry Notes', value: inquiry.notes || 'None' }
            ],
            footer: { text: 'Wubete Hotel Reception' },
            timestamp: new Date().toISOString()
          }]
        };

        const res = await fetch(notifConfig.webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const success = res.status < 400;
        addLog(logTime, inquiry.guestName, 'Webhook Channel', formattedMsg, success);
      } catch (err) {
        addLog(logTime, inquiry.guestName, 'Webhook Channel', `Error dispatching webhook: ${(err as Error).message}`, false);
      }
    }

    // 2. EmailJS API Call (Real client-side delivery)
    if (notifConfig.emailjsEnabled && notifConfig.emailjsServiceId && notifConfig.emailjsTemplateId && notifConfig.emailjsPublicKey) {
      try {
        const templateParams = {
          to_email: notifConfig.emailjsReceiverEmail || inquiry.email,
          guest_name: inquiry.guestName,
          ref_id: inquiry.refId,
          date: inquiry.date,
          status: inquiry.status.toUpperCase(),
          phone: inquiry.phone,
          notes: inquiry.notes,
          staff_notes: inquiry.staffNotes || '',
          type: inquiry.type
        };

        const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: notifConfig.emailjsServiceId,
            template_id: notifConfig.emailjsTemplateId,
            user_id: notifConfig.emailjsPublicKey,
            template_params: templateParams
          })
        });

        const success = res.status < 400;
        addLog(logTime, inquiry.email, 'EmailJS Service', `Email template dispatched for status ${inquiry.status}.`, success);
      } catch (err) {
        addLog(logTime, inquiry.email, 'EmailJS Service', `Error sending via EmailJS: ${(err as Error).message}`, false);
      }
    }
  };

  const addLog = (time: string, recipient: string, channel: string, message: string, success: boolean) => {
    const newLogs = [{ id: 'log-' + Date.now() + Math.random(), time, recipient, channel, message, success }, ...logs];
    setLogs(newLogs);
    localStorage.setItem('wubete_notif_logs', JSON.stringify(newLogs));
  };

  const handleTestTrigger = (inquiry: Inquiry) => {
    triggerAutomaticAlerts(inquiry);
    alert(`Attempting to dispatch configured email/webhook alerts for ${inquiry.guestName}. Check the Notification History Logs tab.`);
  };

  // Quick action for native SMS
  const launchNativeSms = (inquiry: Inquiry) => {
    const template = notifConfig.defaultSmsTemplate
      .replace('{GUEST_NAME}', inquiry.guestName)
      .replace('{REF_ID}', inquiry.refId)
      .replace('{DATE}', inquiry.date)
      .replace('{STATUS}', inquiry.status.toUpperCase());
    
    window.open(`sms:${inquiry.phone}?body=${encodeURIComponent(template)}`, '_blank');
    addLog(new Date().toLocaleTimeString(), inquiry.phone, 'Native SMS App', `Pre-compiled template composed: "${template}"`, true);
  };

  // Quick action for native Mailto
  const launchNativeEmail = (inquiry: Inquiry) => {
    const subject = `Wubete Hotel Reservation Notification [${inquiry.refId}]`;
    const body = `Dear ${inquiry.guestName},\n\nWe are writing to notify you that your Wubete Hotel & Restaurant reservation inquiry with Reference ID ${inquiry.refId} for ${inquiry.date} has been updated to: ${inquiry.status.toUpperCase()}.\n\nDetails:\nType: ${inquiry.type === 'room' ? 'Hotel Room Accommodation' : 'Dining Table reservation'}\nTotal Guests: ${inquiry.guestsCount}\nSpecial requests: ${inquiry.notes || 'None'}\nStaff feedback: ${inquiry.staffNotes || 'None'}\n\nOur hospitality desk looks forward to greeting you.\n\nWarm regards,\nWubete Hotel & Restaurant\nArba Minch, Ethiopia\n093 057 1111`;
    
    window.open(`mailto:${inquiry.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank');
    addLog(new Date().toLocaleTimeString(), inquiry.email, 'Native Mail Composer', `Drafted status confirmation email for ${inquiry.refId}`, true);
  };

  // Stats derivation
  const totalCount = inquiries.length;
  const roomsCount = inquiries.filter(i => i.type === 'room').length;
  const tablesCount = inquiries.filter(i => i.type === 'table').length;
  const pendingCount = inquiries.filter(i => i.status === 'pending').length;
  const confirmedCount = inquiries.filter(i => i.status === 'confirmed').length;

  // Filtering filter Logic
  const filteredInquiries = inquiries.filter(item => {
    const matchesSearch = 
      item.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.refId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.phone.includes(searchTerm) ||
      item.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = typeFilter === 'all' || item.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;

    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="bg-brand-cream/10 min-h-screen py-8 border-b border-brand-border font-sans">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-brand-border/60 pb-6 mb-8 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold block mb-2">Backoffice Operations</span>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-brand-brown">Wubete Management Suite</h2>
            <p className="text-xs text-brand-brown/70 leading-relaxed mt-1">
              Administer reservations, review raw beef and local fish requests, configure instant SMS/email, and manage customer experiences.
            </p>
          </div>
          
          {isAuthenticated && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setIsAuthenticated(false);
                  setPasscode('');
                }}
                className="flex items-center space-x-1.5 px-3 py-1.5 border border-brand-border hover:bg-brand-sand text-brand-brown/80 font-bold uppercase tracking-widest text-[10px]"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>Log Out Admin</span>
              </button>
            </div>
          )}
        </div>

        {/* Lock Screen */}
        {!isAuthenticated ? (
          <div className="max-w-md mx-auto my-12 bg-white border border-brand-border p-8 shadow-xs text-center">
            <div className="mx-auto h-12 w-12 bg-brand-cream border border-brand-gold text-brand-gold flex items-center justify-center mb-4">
              <Lock className="h-6 w-6" />
            </div>
            
            <h3 className="font-serif font-bold text-lg text-brand-brown">Secure Staff Login</h3>
            <p className="text-xs text-brand-brown/60 mt-1 mb-6 leading-normal">
              Authentication required to access guests database, edit booking records, and configure alert protocols.
            </p>

            <form onSubmit={handleAuthSubmit} className="space-y-4 text-left">
              <div>
                <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-2">Passcode Code</label>
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter staff security passcode (Default: 1111)"
                  className="w-full text-center tracking-[0.4em] font-mono text-base border border-brand-border p-3 outline-none focus:border-brand-gold bg-brand-sand/10"
                  required
                />
              </div>

              {authError && (
                <p className="text-xs text-red-600 flex items-center space-x-1 font-semibold">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{authError}</span>
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-brand-brown text-white text-xs font-bold uppercase tracking-widest py-3 hover:bg-brand-brown/95 transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                <Unlock className="h-4 w-4" />
                <span>Unlock Backoffice</span>
              </button>
            </form>

            <div className="bg-brand-cream border border-brand-border p-3 mt-6 text-left">
              <span className="text-[10px] font-mono font-bold text-brand-brown/80 uppercase block mb-1">💡 Demo Notice</span>
              <p className="text-[10px] text-brand-brown/60 leading-normal">
                To test the management workspace directly as a hotel receptionist, please use passcode <strong>1111</strong>.
              </p>
            </div>
          </div>
        ) : (
          /* Main Staff Suite Interface */
          <div>
            
            {/* 1. Quick Analytical Stats Dashboard */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
              <div className="bg-white border border-brand-border p-4">
                <span className="text-[9px] font-bold text-brand-brown/40 uppercase tracking-widest">Total Bookings</span>
                <div className="flex justify-between items-baseline mt-1.5">
                  <span className="font-serif text-2xl font-bold text-brand-brown">{totalCount}</span>
                  <span className="text-[10px] bg-brand-cream border border-brand-border text-brand-brown px-1.5 py-0.5 font-mono">List</span>
                </div>
              </div>

              <div className="bg-white border border-brand-border p-4">
                <span className="text-[9px] font-bold text-brand-brown/40 uppercase tracking-widest">Pending Review</span>
                <div className="flex justify-between items-baseline mt-1.5">
                  <span className="font-serif text-2xl font-bold text-brand-gold">{pendingCount}</span>
                  <span className="h-2 w-2 rounded-full bg-brand-gold animate-pulse" />
                </div>
              </div>

              <div className="bg-white border border-brand-border p-4">
                <span className="text-[9px] font-bold text-brand-brown/40 uppercase tracking-widest">Confirmed Seats</span>
                <div className="flex justify-between items-baseline mt-1.5">
                  <span className="font-serif text-2xl font-bold text-emerald-700">{confirmedCount}</span>
                  <span className="text-[9px] font-bold text-emerald-700 font-mono">Ready</span>
                </div>
              </div>

              <div className="bg-white border border-brand-border p-4">
                <span className="text-[9px] font-bold text-brand-brown/40 uppercase tracking-widest">Room Inquiries</span>
                <div className="flex items-center space-x-1.5 mt-1.5 text-brand-brown">
                  <Bed className="h-4 w-4 text-brand-gold" />
                  <span className="font-serif text-xl font-bold">{roomsCount}</span>
                  <span className="text-[10px] text-brand-brown/50">stays</span>
                </div>
              </div>

              <div className="bg-white border border-brand-border p-4 col-span-2 md:col-span-1">
                <span className="text-[9px] font-bold text-brand-brown/40 uppercase tracking-widest">Dining Tables</span>
                <div className="flex items-center space-x-1.5 mt-1.5 text-brand-brown">
                  <Utensils className="h-4 w-4 text-brand-gold" />
                  <span className="font-serif text-xl font-bold">{tablesCount}</span>
                  <span className="text-[10px] text-brand-brown/50">orders</span>
                </div>
              </div>
            </div>

            {/* 2. Primary Layout Tabs Navigation */}
            <div className="flex border-b border-brand-border/60 mb-6">
              <button
                onClick={() => setDashTab('inquiries')}
                className={`py-3 px-4 text-xs font-bold uppercase tracking-widest border-b-2 cursor-pointer transition-all ${
                  dashTab === 'inquiries'
                    ? 'border-brand-brown text-brand-brown'
                    : 'border-transparent text-brand-brown/40 hover:text-brand-brown/75'
                }`}
              >
                📥 Guest Inquiries ({filteredInquiries.length})
              </button>
              <button
                onClick={() => setDashTab('settings')}
                className={`py-3 px-4 text-xs font-bold uppercase tracking-widest border-b-2 cursor-pointer transition-all ${
                  dashTab === 'settings'
                    ? 'border-brand-brown text-brand-brown'
                    : 'border-transparent text-brand-brown/40 hover:text-brand-brown/75'
                }`}
              >
                ⚙️ Notification Gateways
              </button>
              <button
                onClick={() => setDashTab('logs')}
                className={`py-3 px-4 text-xs font-bold uppercase tracking-widest border-b-2 cursor-pointer transition-all ${
                  dashTab === 'logs'
                    ? 'border-brand-brown text-brand-brown'
                    : 'border-transparent text-brand-brown/40 hover:text-brand-brown/75'
                }`}
              >
                📜 Notification History Logs ({logs.length})
              </button>
            </div>

            {/* Content Tabs Switch */}
            <AnimatePresence mode="wait">
              
              {/* inquiries TAB */}
              {dashTab === 'inquiries' && (
                <motion.div
                  key="inquiries-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                >
                  {/* Left: Filterable Tabular Data (8 columns) */}
                  <div className="lg:col-span-8 space-y-4">
                    
                    {/* Controls/Filters Container */}
                    <div className="bg-white border border-brand-border p-4 flex flex-col md:flex-row gap-4 justify-between items-center">
                      
                      {/* Search box */}
                      <div className="relative w-full md:w-72">
                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-brand-brown/40" />
                        <input
                          type="text"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          placeholder="Search guest name, reference ID, phone..."
                          className="w-full pl-9 pr-4 py-2 text-xs border border-brand-border outline-none focus:border-brand-gold bg-brand-sand/10 font-sans"
                        />
                      </div>

                      {/* Filter Toggles */}
                      <div className="flex flex-wrap gap-2 w-full md:w-auto">
                        {/* Type toggle */}
                        <select
                          value={typeFilter}
                          onChange={(e) => setTypeFilter(e.target.value as any)}
                          className="text-xs font-bold uppercase tracking-wider border border-brand-border p-2 bg-white text-brand-brown outline-none cursor-pointer"
                        >
                          <option value="all">ALL CATEGORIES</option>
                          <option value="room">ROOM STAYS ONLY</option>
                          <option value="table">RESTAURANT TABLES</option>
                        </select>

                        {/* Status toggle */}
                        <select
                          value={statusFilter}
                          onChange={(e) => setStatusFilter(e.target.value as any)}
                          className="text-xs font-bold uppercase tracking-wider border border-brand-border p-2 bg-white text-brand-brown outline-none cursor-pointer"
                        >
                          <option value="all">ALL STATUSES</option>
                          <option value="pending">PENDING INQUIRIES</option>
                          <option value="confirmed">CONFIRMED</option>
                          <option value="cancelled">CANCELLED</option>
                        </select>
                      </div>

                    </div>

                    {/* Bookings List Display */}
                    <div className="bg-white border border-brand-border overflow-hidden">
                      {filteredInquiries.length === 0 ? (
                        <div className="text-center py-16 px-4">
                          <CheckSquare className="h-10 w-10 text-brand-brown/20 mx-auto mb-2" />
                          <p className="text-xs text-brand-brown/60 font-bold uppercase tracking-widest">No matching guest records found.</p>
                          <p className="text-[11px] text-brand-brown/40 mt-1">Try resetting search parameters or selecting another status filter.</p>
                        </div>
                      ) : (
                        <div className="divide-y divide-brand-border/60">
                          {filteredInquiries.map((inq) => {
                            const isSelected = selectedInquiry?.id === inq.id;
                            return (
                              <div 
                                key={inq.id}
                                onClick={() => {
                                  setSelectedInquiry(inq);
                                  setTempStaffNotes(inq.staffNotes || '');
                                  setTempStatus(inq.status);
                                }}
                                className={`p-4 transition-all hover:bg-brand-sand/10 cursor-pointer flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${
                                  isSelected ? 'bg-brand-sand/20 border-l-4 border-brand-gold' : ''
                                }`}
                              >
                                <div className="space-y-1">
                                  <div className="flex items-center space-x-2">
                                    <span className="text-[10px] font-mono tracking-widest uppercase text-brand-gold bg-brand-cream border border-brand-border/60 px-1.5 py-0.5 font-bold">
                                      {inq.refId}
                                    </span>
                                    <span className={`text-[9px] font-mono tracking-wider font-bold px-2 py-0.5 uppercase border ${
                                      inq.type === 'room'
                                        ? 'bg-blue-50 text-blue-700 border-blue-100'
                                        : 'bg-amber-50 text-amber-700 border-amber-100'
                                    }`}>
                                      {inq.type === 'room' ? 'Hotel Room' : 'Table Menu'}
                                    </span>
                                  </div>

                                  <h4 className="font-serif font-bold text-sm text-brand-brown">
                                    {inq.guestName}
                                  </h4>
                                  
                                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-brand-brown/60">
                                    <span className="flex items-center gap-1">
                                      <Calendar className="h-3 w-3 text-brand-gold" />
                                      {inq.date}
                                    </span>
                                    <span>•</span>
                                    <span>{inq.guestsCount} {inq.guestsCount === 1 ? 'Guest' : 'Guests'}</span>
                                    <span>•</span>
                                    <span className="truncate max-w-[200px]">{inq.phone}</span>
                                  </div>
                                </div>

                                <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end">
                                  {/* Status badge */}
                                  <span className={`text-[9px] font-mono font-bold tracking-widest px-2.5 py-1 uppercase border ${
                                    inq.status === 'confirmed'
                                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                      : inq.status === 'cancelled'
                                      ? 'bg-red-50 text-red-800 border-red-200'
                                      : 'bg-brand-cream text-brand-gold border-brand-border'
                                  }`}>
                                    {inq.status}
                                  </span>

                                  <ChevronRight className="h-4 w-4 text-brand-brown/40 hidden sm:block" />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                  </div>

                  {/* Right Drawer/Editor Panel (4 columns) */}
                  <div className="lg:col-span-4">
                    {selectedInquiry ? (
                      <div className="bg-white border border-brand-border p-6 space-y-6 sticky top-24">
                        
                        {/* Panel Header */}
                        <div className="flex justify-between items-start pb-4 border-b border-brand-border/60">
                          <div>
                            <span className="text-[10px] font-mono tracking-widest text-brand-gold block font-bold">Inquiry Management</span>
                            <h3 className="font-serif font-bold text-lg text-brand-brown">{selectedInquiry.guestName}</h3>
                            <span className="text-[11px] text-brand-brown/50 font-mono">ID: {selectedInquiry.refId}</span>
                          </div>
                          <button
                            onClick={() => setSelectedInquiry(null)}
                            className="text-brand-brown/40 hover:text-brand-brown p-1"
                            title="Close drawer"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>

                        {/* Client details block */}
                        <div className="space-y-2 text-xs text-brand-brown bg-brand-cream/20 border border-brand-border/40 p-4 font-sans">
                          <p className="flex items-center gap-2">
                            <Phone className="h-3.5 w-3.5 text-brand-gold" />
                            <strong>Phone:</strong> <a href={`tel:${selectedInquiry.phone}`} className="underline hover:text-brand-gold">{selectedInquiry.phone}</a>
                          </p>
                          <p className="flex items-center gap-2">
                            <Mail className="h-3.5 w-3.5 text-brand-gold" />
                            <strong>Email:</strong> <a href={`mailto:${selectedInquiry.email}`} className="underline hover:text-brand-gold">{selectedInquiry.email}</a>
                          </p>
                          <p className="flex items-center gap-2">
                            <Calendar className="h-3.5 w-3.5 text-brand-gold" />
                            <strong>Date:</strong> {selectedInquiry.date}
                          </p>
                          <p className="flex items-center gap-2">
                            <User className="h-3.5 w-3.5 text-brand-gold" />
                            <strong>Party size:</strong> {selectedInquiry.guestsCount} guests
                          </p>
                          <div className="border-t border-brand-border/40 pt-2 mt-2">
                            <p className="text-[11px] text-brand-brown/70 leading-relaxed italic">
                              "{selectedInquiry.notes || 'No special requests submitted.'}"
                            </p>
                          </div>
                        </div>

                        {/* Update Form */}
                        <form onSubmit={handleUpdateInquiry} className="space-y-4">
                          <div>
                            <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Update Status</label>
                            <div className="grid grid-cols-3 gap-1.5">
                              {(['pending', 'confirmed', 'cancelled'] as const).map((status) => (
                                <button
                                  key={status}
                                  type="button"
                                  onClick={() => setTempStatus(status)}
                                  className={`py-1.5 text-[10px] font-bold uppercase tracking-wider border cursor-pointer text-center ${
                                    tempStatus === status
                                      ? 'bg-brand-brown text-white border-brand-brown'
                                      : 'bg-white border-brand-border text-brand-brown/60 hover:bg-brand-sand/10'
                                  }`}
                                >
                                  {status}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Staff Backoffice Notes</label>
                            <textarea
                              rows={3}
                              value={tempStaffNotes}
                              onChange={(e) => setTempStaffNotes(e.target.value)}
                              placeholder="e.g. Assigned table 4, verified deposit, phoned customer..."
                              className="w-full text-xs border border-brand-border p-2 outline-none focus:border-brand-gold bg-brand-sand/10 resize-none font-sans"
                            />
                          </div>

                          <button
                            type="submit"
                            className="w-full bg-brand-brown text-white text-xs font-bold uppercase tracking-widest py-3 hover:bg-brand-brown/95 transition-all cursor-pointer"
                          >
                            Save Status & Staff Notes
                          </button>
                        </form>

                        {/* Interactive Dispatch Alert buttons */}
                        <div className="border-t border-brand-border/60 pt-4 space-y-2.5">
                          <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block">Dispatch Notification Actions</label>
                          
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              onClick={() => launchNativeSms(selectedInquiry)}
                              className="flex items-center justify-center gap-1.5 p-2 border border-brand-border hover:bg-brand-sand/20 text-brand-brown text-[10px] font-bold uppercase tracking-wider"
                            >
                              <MessageSquare className="h-3.5 w-3.5 text-brand-gold" />
                              <span>Native SMS</span>
                            </button>
                            <button
                              onClick={() => launchNativeEmail(selectedInquiry)}
                              className="flex items-center justify-center gap-1.5 p-2 border border-brand-border hover:bg-brand-sand/20 text-brand-brown text-[10px] font-bold uppercase tracking-wider"
                            >
                              <Mail className="h-3.5 w-3.5 text-brand-gold" />
                              <span>Native Email</span>
                            </button>
                          </div>

                          <button
                            onClick={() => handleTestTrigger(selectedInquiry)}
                            className="w-full flex items-center justify-center gap-2 p-2 bg-brand-cream border border-brand-gold hover:bg-brand-cream/80 text-brand-brown text-[10px] font-bold uppercase tracking-widest"
                          >
                            <Bell className="h-3.5 w-3.5 text-brand-gold animate-bounce" />
                            <span>Trigger Configured APIs</span>
                          </button>
                        </div>

                        {/* Delete Booking Button */}
                        <div className="border-t border-brand-border/60 pt-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleDeleteInquiry(selectedInquiry.id)}
                            className="text-[9px] font-bold uppercase tracking-wider text-red-600 hover:underline flex items-center space-x-1 ml-auto cursor-pointer"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>Delete Inquiry Permanently</span>
                          </button>
                        </div>

                      </div>
                    ) : (
                      <div className="border border-dashed border-brand-border/60 p-8 text-center text-brand-brown/40 h-72 flex flex-col justify-center bg-white">
                        <Sliders className="h-8 w-8 mx-auto mb-2 opacity-60 text-brand-gold" />
                        <p className="text-xs font-bold uppercase tracking-wider">No Guest Selected</p>
                        <p className="text-[11px] mt-1 leading-normal max-w-[200px] mx-auto">
                          Select any reservation inquiry card from the list to update status, append private notes, and trigger API alerts.
                        </p>
                      </div>
                    )}
                  </div>

                </motion.div>
              )}

              {/* settings TAB */}
              {dashTab === 'settings' && (
                <motion.div
                  key="settings-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="max-w-3xl mx-auto"
                >
                  <form onSubmit={handleSaveConfig} className="bg-white border border-brand-border p-6 md:p-8 space-y-6">
                    
                    <div>
                      <h3 className="font-serif font-bold text-lg text-brand-brown flex items-center space-x-2">
                        <Bell className="h-5 w-5 text-brand-gold" />
                        <span>Notification Gateways Settings</span>
                      </h3>
                      <p className="text-xs text-brand-brown/60 leading-relaxed mt-1">
                        Connect real webhook and communication clients to push status updates and reservation alerts straight to the staff.
                      </p>
                    </div>

                    {/* Discord/Slack Webhook Configuration */}
                    <div className="border-t border-brand-border/60 pt-6 space-y-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-brand-brown">Discord / Slack Webhook</h4>
                          <p className="text-[11px] text-brand-brown/60 leading-normal">
                            Automatically broadcast beautiful embeds to communication channels on status changes.
                          </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={notifConfig.webhookEnabled}
                            onChange={(e) => setNotifConfig({ ...notifConfig, webhookEnabled: e.target.checked })}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-brand-sand peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-brown"></div>
                        </label>
                      </div>

                      {notifConfig.webhookEnabled && (
                        <div>
                          <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Webhook URL</label>
                          <input
                            type="url"
                            value={notifConfig.webhookUrl}
                            onChange={(e) => setNotifConfig({ ...notifConfig, webhookUrl: e.target.value })}
                            placeholder="https://discord.com/api/webhooks/... or Slack endpoint"
                            className="w-full text-xs border border-brand-border p-2.5 outline-none focus:border-brand-gold bg-brand-sand/10 font-mono"
                            required={notifConfig.webhookEnabled}
                          />
                        </div>
                      )}
                    </div>

                    {/* EmailJS Client configuration */}
                    <div className="border-t border-brand-border/60 pt-6 space-y-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-brand-brown">EmailJS Delivery Gateway</h4>
                          <p className="text-[11px] text-brand-brown/60 leading-normal">
                            Dispatch custom client-side automated emails to staff or guests on confirmation.
                          </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={notifConfig.emailjsEnabled}
                            onChange={(e) => setNotifConfig({ ...notifConfig, emailjsEnabled: e.target.checked })}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-brand-sand peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-brown"></div>
                        </label>
                      </div>

                      {notifConfig.emailjsEnabled && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">EmailJS Service ID</label>
                            <input
                              type="text"
                              value={notifConfig.emailjsServiceId}
                              onChange={(e) => setNotifConfig({ ...notifConfig, emailjsServiceId: e.target.value })}
                              placeholder="e.g. service_xxxxxx"
                              className="w-full text-xs border border-brand-border p-2.5 outline-none focus:border-brand-gold bg-brand-sand/10 font-mono"
                              required={notifConfig.emailjsEnabled}
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">EmailJS Template ID</label>
                            <input
                              type="text"
                              value={notifConfig.emailjsTemplateId}
                              onChange={(e) => setNotifConfig({ ...notifConfig, emailjsTemplateId: e.target.value })}
                              placeholder="e.g. template_xxxxxx"
                              className="w-full text-xs border border-brand-border p-2.5 outline-none focus:border-brand-gold bg-brand-sand/10 font-mono"
                              required={notifConfig.emailjsEnabled}
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">EmailJS Public Key API</label>
                            <input
                              type="text"
                              value={notifConfig.emailjsPublicKey}
                              onChange={(e) => setNotifConfig({ ...notifConfig, emailjsPublicKey: e.target.value })}
                              placeholder="e.g. user_xxxxxxxxxxxxxx"
                              className="w-full text-xs border border-brand-border p-2.5 outline-none focus:border-brand-gold bg-brand-sand/10 font-mono"
                              required={notifConfig.emailjsEnabled}
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Fallback Staff Recipient Email</label>
                            <input
                              type="email"
                              value={notifConfig.emailjsReceiverEmail}
                              onChange={(e) => setNotifConfig({ ...notifConfig, emailjsReceiverEmail: e.target.value })}
                              placeholder="e.g. info@wubetehotel.com"
                              className="w-full text-xs border border-brand-border p-2.5 outline-none focus:border-brand-gold bg-brand-sand/10"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Default templates text-box */}
                    <div className="border-t border-brand-border/60 pt-6 space-y-4">
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-brand-brown">Default SMS Template Structure</h4>
                        <p className="text-[11px] text-brand-brown/60 leading-normal">
                          This structure configures raw text formatting pre-loaded into SMS clients when dispatching manual text notifications.
                        </p>
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Template Content</label>
                        <textarea
                          rows={2}
                          value={notifConfig.defaultSmsTemplate}
                          onChange={(e) => setNotifConfig({ ...notifConfig, defaultSmsTemplate: e.target.value })}
                          className="w-full text-xs border border-brand-border p-2.5 outline-none focus:border-brand-gold bg-brand-sand/10 font-sans"
                        />
                        <div className="flex flex-wrap gap-x-3 text-[9px] text-brand-brown/40 mt-1 font-mono uppercase">
                          <span>Variables:</span>
                          <span>&#123;GUEST_NAME&#125;</span>
                          <span>&#123;REF_ID&#125;</span>
                          <span>&#123;DATE&#125;</span>
                          <span>&#123;STATUS&#125;</span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-brand-brown text-white text-xs font-bold uppercase tracking-widest py-3 hover:bg-brand-brown/95 transition-all cursor-pointer flex items-center justify-center space-x-2"
                    >
                      <Settings className="h-4 w-4" />
                      <span>Save Notification Configurations</span>
                    </button>

                  </form>
                </motion.div>
              )}

              {/* logs TAB */}
              {dashTab === 'logs' && (
                <motion.div
                  key="logs-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="max-w-4xl mx-auto"
                >
                  <div className="bg-white border border-brand-border p-6 space-y-4">
                    <div className="flex justify-between items-center border-b border-brand-border/60 pb-4">
                      <div>
                        <h3 className="font-serif font-bold text-lg text-brand-brown">Notification History Log</h3>
                        <p className="text-xs text-brand-brown/60">Audit trail of automated notifications and manual SMS/email dispatches compiled during this session.</p>
                      </div>
                      <button
                        onClick={() => {
                          if (confirm('Clear audit logs history?')) {
                            setLogs([]);
                            localStorage.removeItem('wubete_notif_logs');
                          }
                        }}
                        className="text-[10px] font-bold uppercase tracking-wider text-red-600 hover:underline"
                      >
                        Clear Audit Trail
                      </button>
                    </div>

                    {logs.length === 0 ? (
                      <div className="text-center py-12 text-brand-brown/40">
                        <FileText className="h-10 w-10 mx-auto opacity-50 mb-1" />
                        <p className="text-xs font-bold uppercase tracking-wider">No Notification Alerts Dispatched Yet</p>
                        <p className="text-[10px] mt-1">Actions triggered on client inquiries will log status confirmations here.</p>
                      </div>
                    ) : (
                      <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                        {logs.map((log) => (
                          <div key={log.id} className="border border-brand-border p-3.5 flex flex-col md:flex-row justify-between gap-3 text-xs">
                            <div className="space-y-1">
                              <div className="flex items-center space-x-2">
                                <span className={`h-2.5 w-2.5 rounded-full ${log.success ? 'bg-emerald-500' : 'bg-red-500'}`} />
                                <span className="font-bold text-brand-brown font-mono text-[10px] bg-brand-sand px-1.5 py-0.5 border border-brand-border/40 uppercase">
                                  {log.channel}
                                </span>
                                <span className="text-[10px] text-brand-brown/50">• {log.time}</span>
                              </div>
                              <p className="font-medium text-brand-brown/90">
                                Recipient: <span className="font-bold">{log.recipient}</span>
                              </p>
                              <p className="text-brand-brown/70 italic text-[11px] leading-relaxed">
                                "{log.message}"
                              </p>
                            </div>

                            <span className={`text-[9px] font-bold uppercase tracking-wider h-fit px-2 py-0.5 border self-start md:self-center ${
                              log.success 
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
                                : 'bg-red-50 text-red-800 border-red-200'
                            }`}>
                              {log.success ? 'Success' : 'Failure'}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

            </AnimatePresence>

          </div>
        )}

      </div>
    </div>
  );
}
