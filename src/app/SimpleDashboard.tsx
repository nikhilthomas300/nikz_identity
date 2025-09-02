"use client";

import React, { useState } from "react";
import {
  FiUser,
  FiEdit3,
  FiCode,
  FiMail,
  FiPhone,
  FiGlobe,
  FiDownload,
  FiEdit,
  FiCheck,
  FiX,
  FiMapPin,
  FiUsers,
  FiClock,
  FiShare2,
  FiBriefcase,
} from "react-icons/fi";
import QRCode from "qrcode";

interface UserProfile {
  name: string;
  title: string; // Designation
  company: string;
  email: string;
  phone: string;
  website: string;
  address: string; // Office address
  linkedin?: string; // optional
  avatar?: string;
}

interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

const SimpleDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isEditing, setIsEditing] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [showQRModal, setShowQRModal] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const [profile, setProfile] = useState<UserProfile>({
    name: "Nikhil Thomas Alexander",
    title: "Senior Software Engineer & Tech Lead",
    company: "Tech Innovations Solutions Pvt Ltd",
    email: "nikhil.thomas@techinnovations.com",
    phone: "+91 98765 43210",
    website: "https://nikhilthomas.dev",
    address: "Bangalore, Karnataka, India",
    linkedin: "https://www.linkedin.com/in/yourprofile",
  });

  const [editForm, setEditForm] = useState(profile);

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  };

  const addToast = (message: string, type: Toast["type"] = "info") => {
    const id = Math.random().toString(36).substr(2, 9);
    const toast = { id, message, type };
    setToasts((prev) => [...prev, toast]);
    setTimeout(() => removeToast(id), 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const generateVCard = () => {
    return `BEGIN:VCARD
VERSION:3.0
FN:${profile.name}
ORG:${profile.company}
TITLE:${profile.title}
EMAIL:${profile.email}
TEL:${profile.phone}
URL:${profile.website}
ADR:;;${profile.address};;;;
X-SOCIALPROFILE;type=linkedin:${profile.linkedin ?? ""}
END:VCARD`;
  };

  const generateQRCode = async () => {
    try {
      const vCard = generateVCard();
      const url = await QRCode.toDataURL(vCard, {
        width: 300,
        margin: 2,
        color: {
          dark: "#1f2937",
          light: "#ffffff",
        },
      });
      setQrCodeUrl(url);
      return url;
    } catch (error) {
      console.error("Error generating QR code:", error);
      addToast("Failed to generate QR code", "error");
      return null;
    }
  };

  const downloadQRCode = () => {
    if (qrCodeUrl) {
      const link = document.createElement("a");
      link.download = `${profile.name.replace(/\s+/g, "_")}_business_card.png`;
      link.href = qrCodeUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      addToast("QR code downloaded successfully", "success");
    }
  };

  const handleSave = async () => {
    try {
      setProfile(editForm);
      addToast("Profile updated successfully", "success");
      // Don't change editing state - keep the form visible
      // In a real app, you would save to backend here
    } catch (error) {
      addToast("Failed to save profile", "error");
    }
  };

  const handleCancel = () => {
    setEditForm(profile);
    setIsEditing(false);
    addToast("Changes discarded", "info");
  };

  // Avatar upload removed per request

  const handleGenerateQR = async () => {
    const url = await generateQRCode();
    if (url) {
      setShowQRModal(true);
    }
  };

  React.useEffect(() => {
    if (activeTab === "qr") {
      generateQRCode();
    }
  }, [activeTab, profile]);

  // Disable auto-scroll completely during editing to prevent mobile keyboard issues
  const prevActiveTabRef = React.useRef(activeTab);
  const [hasEverBeenEditing, setHasEverBeenEditing] = React.useState(false);
  
  React.useEffect(() => {
    if (isEditing) {
      setHasEverBeenEditing(true);
    }
  }, [isEditing]);

  React.useEffect(() => {
    // Always scroll when switching tabs, never when editing
    if (typeof window !== "undefined" && 
        !isEditing && 
        prevActiveTabRef.current !== activeTab) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    prevActiveTabRef.current = activeTab;
  }, [activeTab, isEditing]);

  const Toast = ({ toast }: { toast: Toast }) => (
    <div
      className={`fixed top-6 right-6 z-50 p-4 rounded-2xl shadow-lg backdrop-blur-sm transition-all duration-300 max-w-sm ${
        toast.type === "success"
          ? "bg-green-500 text-white"
          : toast.type === "error"
          ? "bg-red-500 text-white"
          : "bg-blue-500 text-white"
      }`}
    >
      <div className="flex items-center justify-between space-x-3">
        <div className="flex items-center space-x-3">
          {toast.type === "success" && <FiCheck className="w-5 h-5" />}
          {toast.type === "error" && <FiX className="w-5 h-5" />}
          {toast.type === "info" && <FiClock className="w-5 h-5" />}
          <span className="font-medium">{toast.message}</span>
        </div>
        <button
          onClick={() => removeToast(toast.id)}
          className="text-white opacity-80 hover:opacity-100 transition-opacity"
        >
          <FiX className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  // Reusable contact info card used in Home and QR pages for consistent UI
  const ContactInfoCard = ({ profile }: { profile: UserProfile }) => (
    <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-5">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
      <div className="space-y-4">
        <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-2xl">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
            <FiMail className="w-5 h-5 text-blue-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-gray-600 text-sm">Email</p>
            <p className="text-gray-900 text-sm font-medium truncate">{profile.email}</p>
          </div>
        </div>

        <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-2xl">
          <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
            <FiPhone className="w-5 h-5 text-green-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-gray-600 text-sm">Phone</p>
            <p className="text-gray-900 text-sm font-medium">{profile.phone}</p>
          </div>
        </div>

        <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-2xl">
          <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
            <FiGlobe className="w-5 h-5 text-purple-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-gray-600 text-sm">Website</p>
            <p className="text-gray-900 text-sm font-medium truncate">{profile.website}</p>
          </div>
        </div>

        <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-2xl">
          <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
            <FiMapPin className="w-5 h-5 text-orange-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-gray-600 text-sm">Office Address</p>
            <p className="text-gray-900 text-sm font-medium">{profile.address}</p>
          </div>
        </div>

        {profile.linkedin && (
          <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-2xl">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <FiGlobe className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-gray-600 text-sm">LinkedIn</p>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-blue-700 text-sm font-medium inline-block max-w-full truncate"
              >
                {profile.linkedin}
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );

// Separate EditProfileForm component to prevent re-rendering issues
const EditProfileForm = ({ editForm, setEditForm, handleSave, setActiveTab }: {
  editForm: UserProfile;
  setEditForm: React.Dispatch<React.SetStateAction<UserProfile>>;
  handleSave: () => void;
  setActiveTab: (tab: string) => void;
}) => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Edit Profile</h3>
        
        {/* Form Fields */}
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={editForm.name}
              onChange={(e) =>
                setEditForm(prev => ({ ...prev, name: e.target.value }))
              }
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
              placeholder="Enter your full name"
              autoComplete="name"
              autoCorrect="off"
              autoCapitalize="words"
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1">
              Designation
            </label>
            <input
              type="text"
              value={editForm.title}
              onChange={(e) =>
                setEditForm(prev => ({ ...prev, title: e.target.value }))
              }
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
              placeholder="e.g. Software Engineer"
              autoComplete="organization-title"
              autoCorrect="off"
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1">
              Company
            </label>
            <input
              type="text"
              value={editForm.company}
              onChange={(e) =>
                setEditForm(prev => ({ ...prev, company: e.target.value }))
              }
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
              placeholder="Company name"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-1">
                Email address
              </label>
              <input
                type="email"
                value={editForm.email}
                onChange={(e) =>
                  setEditForm(prev => ({ ...prev, email: e.target.value }))
                }
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                placeholder="your.email@company.com"
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                inputMode="email"
              />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-1">
                Phone number
              </label>
              <input
                type="tel"
                value={editForm.phone}
                onChange={(e) =>
                  setEditForm(prev => ({ ...prev, phone: e.target.value }))
                }
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                placeholder="+1 (555) 123-4567"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-1">
                Website
              </label>
              <input
                type="url"
                value={editForm.website}
                onChange={(e) =>
                  setEditForm(prev => ({ ...prev, website: e.target.value }))
                }
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                placeholder="https://yourwebsite.com"
              />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-1">
                LinkedIn URL (optional)
              </label>
              <input
                type="url"
                value={editForm.linkedin ?? ""}
                onChange={(e) =>
                  setEditForm(prev => ({ ...prev, linkedin: e.target.value }))
                }
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                placeholder="https://linkedin.com/in/username"
              />
            </div>
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1">
              Office address
            </label>
            <input
              type="text"
              value={editForm.address}
              onChange={(e) =>
                setEditForm(prev => ({ ...prev, address: e.target.value }))
              }
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
              placeholder="Street, City, State, Country"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          <button
            onClick={handleSave}
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 px-4 rounded-xl hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2"
          >
            <FiCheck className="w-4 h-4" />
            Save
          </button>
          <button
            onClick={() => setActiveTab("qr")}
            className="bg-green-600 text-white font-semibold py-3 px-4 rounded-xl hover:bg-green-700 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <FiCode className="w-4 h-4" />
            View QR
          </button>
        </div>
      </div>
    </div>
  );
};

const ProfileView = ({ editForm, setEditForm, handleSave, setActiveTab }: {
  editForm: UserProfile;
  setEditForm: React.Dispatch<React.SetStateAction<UserProfile>>;
  handleSave: () => void;
  setActiveTab: (tab: string) => void;
}) => {
  return (
    <EditProfileForm 
      editForm={editForm}
      setEditForm={setEditForm}
      handleSave={handleSave}
      setActiveTab={setActiveTab}
    />
  );
};

  const DashboardView = () => (
    <div className="space-y-6">
      {/* My Digital Card */}
      <div className="bg-blue-600 rounded-3xl p-6 text-white shadow-lg relative">
        <div className="flex items-center justify-between">
          <div className="min-w-0 pr-4">
            <p className="text-white/80 text-sm mb-1">My Digital Card</p>
            <h2 className="text-lg font-semibold truncate">{profile.name}</h2>
            <p className="text-blue-100 text-xs truncate">{profile.title}</p>
          </div>
          <div>
            {profile.avatar ? (
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-12 h-12 rounded-xl object-cover border-2 border-white/30"
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <FiUser className="text-white" />
              </div>
            )}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-4">
          <button
            onClick={() => setActiveTab("qr")}
            className="bg-white text-blue-700 font-medium py-2.5 rounded-xl text-sm hover:bg-blue-50 transition"
          >
            View QR
          </button>
          <button
            onClick={() => setIsEditing(true)}
            className="bg-blue-500/30 text-white font-medium py-2.5 rounded-xl text-sm border border-white/30 hover:bg-blue-500/40 transition"
          >
            Edit Profile
          </button>
        </div>
      </div>

      {/* Contact Information */}
      <ContactInfoCard profile={profile} />
    </div>
  );

  const EditView = () => {
    // Prevent scroll-related issues during editing
    React.useEffect(() => {
      // Disable scroll restoration during editing
      if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
      }
      
      return () => {
        if ('scrollRestoration' in history) {
          history.scrollRestoration = 'auto';
        }
      };
    }, []);

    return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6">
        {/* Form Fields (simplified) */}
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={editForm.name}
              onChange={(e) =>
                setEditForm({ ...editForm, name: e.target.value })
              }
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
              placeholder="Enter your full name"
              autoComplete="name"
              autoCorrect="off"
              autoCapitalize="words"
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1">
              Designation
            </label>
            <input
              type="text"
              value={editForm.title}
              onChange={(e) =>
                setEditForm({ ...editForm, title: e.target.value })
              }
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
              placeholder="e.g. Software Engineer"
              autoComplete="organization-title"
              autoCorrect="off"
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1">
              Company
            </label>
            <input
              type="text"
              value={editForm.company}
              onChange={(e) =>
                setEditForm({ ...editForm, company: e.target.value })
              }
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
              placeholder="Company name"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-1">
                Email address
              </label>
              <input
                type="email"
                value={editForm.email}
                onChange={(e) =>
                  setEditForm({ ...editForm, email: e.target.value })
                }
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                placeholder="your.email@company.com"
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                inputMode="email"
              />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-1">
                Phone number
              </label>
              <input
                type="tel"
                value={editForm.phone}
                onChange={(e) =>
                  setEditForm({ ...editForm, phone: e.target.value })
                }
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                placeholder="+1 (555) 123-4567"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-1">
                Website
              </label>
              <input
                type="url"
                value={editForm.website}
                onChange={(e) =>
                  setEditForm({ ...editForm, website: e.target.value })
                }
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                placeholder="https://yourwebsite.com"
              />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-1">
                LinkedIn URL (optional)
              </label>
              <input
                type="url"
                value={editForm.linkedin ?? ""}
                onChange={(e) =>
                  setEditForm({ ...editForm, linkedin: e.target.value })
                }
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                placeholder="https://linkedin.com/in/username"
              />
            </div>
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1">
              Office address
            </label>
            <input
              type="text"
              value={editForm.address}
              onChange={(e) =>
                setEditForm({ ...editForm, address: e.target.value })
              }
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
              placeholder="Street, City, State, Country"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3 mt-6">
          <button
            onClick={handleSave}
            className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 px-4 rounded-xl hover:shadow-lg transition-all duration-200"
          >
            Save Changes
          </button>
          <button
            onClick={handleCancel}
            className="flex-1 bg-gray-100 text-gray-700 font-semibold py-3 px-4 rounded-xl hover:bg-gray-200 transition-all duration-200"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
    );
  };

  const QRCodeView = () => (
    <div className="space-y-6">
      {/* QR Code Card */}
      <div className="bg-white rounded-3xl shadow-lg border border-blue-100 p-6 text-center">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-1">
            Business Card QR Code
          </h2>
          <p className="text-gray-500 text-sm">
            Scan to add my contact information
          </p>
        </div>

        {qrCodeUrl ? (
          <>
            <div className="bg-gray-50 rounded-2xl p-5 mb-6 inline-block border border-blue-100">
              <img src={qrCodeUrl} alt="QR Code" className="w-64 h-64" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={downloadQRCode}
                className="flex items-center justify-center gap-2 bg-white border border-blue-200 text-blue-700 font-medium py-2.5 px-3 rounded-xl hover:bg-blue-50 transition"
              >
                <FiDownload className="w-4 h-4" />
                <span className="text-sm">Download</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab("profile");
                  setIsEditing(false);
                }}
                className="flex items-center justify-center gap-2 bg-white border border-blue-200 text-blue-700 font-medium py-2.5 px-3 rounded-xl hover:bg-blue-50 transition"
              >
                <FiEdit className="w-4 h-4" />
                <span className="text-sm">Edit</span>
              </button>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-64">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>

      {/* Contact Information (reused from Home) */}
      <div className="space-y-4">
        <ContactInfoCard profile={profile} />
      </div>
    </div>
  );

  const Sidebar = () => (
    <aside className="space-y-4">
      <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-5">
        <h3 className="text-base font-semibold text-gray-900 mb-3">
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setActiveTab("qr")}
            className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
          >
            <FiCode className="w-4 h-4" /> View QR Code
          </button>
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gray-100 text-gray-800 text-sm font-medium hover:bg-gray-200"
          >
            <FiEdit3 className="w-4 h-4" /> Edit Profile
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-5">
        <h3 className="text-base font-semibold text-gray-900 mb-3">Contacts</h3>
        <div className="space-y-3 text-sm">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition"
          >
            <span className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
              <FiMail className="text-blue-600" />
            </span>
            <span className="truncate">{profile.email}</span>
          </a>
          <a
            href={`tel:${profile.phone}`}
            className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition"
          >
            <span className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
              <FiPhone className="text-blue-600" />
            </span>
            <span>{profile.phone}</span>
          </a>
          <a
            href={profile.website}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition"
          >
            <span className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
              <FiGlobe className="text-blue-600" />
            </span>
            <span className="truncate">{profile.website}</span>
          </a>
        </div>
      </div>
    </aside>
  );

  // QR Modal
  const QRModal = () => {
    if (!showQRModal) return null;
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-6">
        <div className="bg-white rounded-3xl max-w-sm w-full p-8 shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">
              QR Code Generated
            </h3>
            <button
              onClick={() => setShowQRModal(false)}
              className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 transition-all duration-200"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          {qrCodeUrl && (
            <>
              <div className="text-center mb-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-6 inline-block">
                  <img src={qrCodeUrl} alt="QR Code" className="w-40 h-40" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    downloadQRCode();
                    setShowQRModal(false);
                  }}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 px-4 rounded-2xl hover:shadow-lg transition-all duration-200 transform hover:scale-105"
                >
                  Download
                </button>
                <button
                  onClick={() => setShowQRModal(false)}
                  className="bg-gray-100 text-gray-700 font-semibold py-3 px-4 rounded-2xl hover:bg-gray-200 transition-all duration-200"
                >
                  Close
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(1200px_600px_at_50%_-200px,#eaf2ff,transparent),linear-gradient(#eef4ff,#eef4ff)]">
      {/* Toasts */}
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} />
      ))}

      {/* QR Modal */}
      <QRModal />

      <div className="max-w-md md:max-w-3xl lg:max-w-5xl xl:max-w-6xl mx-auto">
        {/* Top Header with branding */}
        <div className="bg-white shadow-sm border-b border-gray-100 px-4 md:px-6 py-3 md:py-4 rounded-b-3xl">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => {
                setActiveTab("dashboard");
                setIsEditing(false);
              }}
              className="flex items-center gap-2 min-w-0 hover:bg-gray-50 rounded-lg p-2 -ml-2 transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                DE
              </div>
              <span className="text-base md:text-lg font-semibold text-gray-900 truncate">
                Digital Enterprise
              </span>
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={() => addToast("Logged out", "info")}
                className="text-xs px-3 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200"
              >
                Logout
              </button>
              <button
                onClick={() => {
                  setIsEditing(true);
                  // Don't change tab if already on profile to avoid scroll
                  if (activeTab !== "profile") {
                    setActiveTab("profile");
                  }
                }}
                className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center"
                aria-label="Edit Profile"
              >
                <FiUser className="text-white w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 md:p-6 pb-24 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {/* Greeting under header for dashboard */}
          {!isEditing && activeTab === "dashboard" && (
            <div className="md:col-span-3">
              <div className="bg-white border border-gray-100 rounded-2xl px-4 py-3">
                <p className="text-sm text-gray-600">{getGreeting()},</p>
                <p className="text-lg font-semibold text-gray-900">
                  Welcome to your Digital Identity.
                </p>
              </div>
            </div>
          )}

          {/* Dashboard View */}
          {!isEditing && activeTab === "dashboard" && (
            <div className="md:col-span-3">
              <DashboardView />
            </div>
          )}

          {/* Profile View - always shows the form */}
          {activeTab === "profile" && (
            <div className="md:col-span-3">
              <ProfileView 
                editForm={editForm}
                setEditForm={setEditForm}
                handleSave={handleSave}
                setActiveTab={setActiveTab}
              />
            </div>
          )}

          {/* QR Code View */}
          {!isEditing && activeTab === "qr" && (
            <div className="md:col-span-3">
              <QRCodeView />
            </div>
          )}

          {/* Edit View - shows only when editing from dashboard/other places */}
          {isEditing && activeTab !== "profile" && (
            <div className="md:col-span-3">
              <EditView />
            </div>
          )}
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 rounded-t-2xl shadow-lg md:hidden">
          <div className="max-w-md mx-auto px-4 py-4">
            <div className="flex justify-around">
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`flex flex-col items-center gap-1 py-2 px-3 rounded-xl transition-all duration-200 ${
                  activeTab === "dashboard"
                    ? "bg-blue-600 text-white shadow"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                }`}
              >
                <FiBriefcase className="w-5 h-5" />
                <span className="text-xs leading-none font-medium">
                  Dashboard
                </span>
              </button>
              <button
                onClick={() => {
                  setActiveTab("profile");
                  setIsEditing(false);
                }}
                className={`flex flex-col items-center gap-1 py-2 px-3 rounded-xl transition-all duration-200 ${
                  activeTab === "profile"
                    ? "bg-blue-600 text-white shadow"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                }`}
              >
                <FiUser className="w-5 h-5" />
                <span className="text-xs leading-none font-medium">
                  My Profile
                </span>
              </button>
              <button
                onClick={() => setActiveTab("qr")}
                className={`flex flex-col items-center gap-1 py-2 px-3 rounded-xl transition-all duration-200 ${
                  activeTab === "qr"
                    ? "bg-blue-600 text-white shadow"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                }`}
              >
                <FiCode className="w-5 h-5" />
                <span className="text-xs leading-none font-medium">
                  QR Code
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimpleDashboard;
