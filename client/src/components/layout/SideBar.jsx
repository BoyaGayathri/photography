

import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Home, LogOut, Menu, X, ChevronDown, ChevronUp, Folder, Search } from "lucide-react";

const SideBar = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [filteredLinks, setFilteredLinks] = useState([]);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const sidebarRef = useRef(null);
  const userDropdownRef = useRef(null);

  // Dummy user data (replace with context/auth if needed)
  const userEmail = "admin@example.com";
  const userName = "Admin";

  // Define icons explicitly to avoid dynamic resolution issues
  const iconMap = {
    Home: Home,
    Folder: Folder,
  };

  const navItems = [
    {
      section: "Dashboard",
      links: [{ to: "/admin/dashboard", label: "Dashboard", icon: "Home" }],
    },
   
    {
      section: "Available Dates",
      links: [
        { to: "/admin/available-dates", label: "Manage Available Dates", icon: "Folder" },
      ],
      
    },

     {
      section: "Bookings",
      links: [
        { to: "/admin/bookings", label: "Manage Bookings", icon: "Folder" },
      ],
    },
  ];

  useEffect(() => {
    if (searchText.trim() === "") {
      setFilteredLinks(navItems);
    } else {
      const lower = searchText.toLowerCase();
      const filtered = navItems
        .map((section) => {
          const matchedLinks = section.links.filter((link) =>
            link.label.toLowerCase().includes(lower)
          );
          return matchedLinks.length > 0
            ? { section: section.section, links: matchedLinks }
            : null;
        })
        .filter(Boolean);
      setFilteredLinks(filtered);
    }
  }, [searchText]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        sidebarOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target)
      ) {
        setSidebarOpen(false);
      }
      if (
        userDropdownOpen &&
        userDropdownRef.current &&
        !userDropdownRef.current.contains(event.target)
      ) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  },  [sidebarOpen, userDropdownOpen]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login"); // Navigate to login page
  };

  const handleLinkClick = () => {
    if (window.innerWidth < 1024) setSidebarOpen(false);
  };

  // Function to safely render icons
  const renderIcon = (iconName) => {
    const IconComponent = iconMap[iconName];
    return IconComponent ? <IconComponent className="w-5 h-5 text-indigo-500 mr-2" /> : null;
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {sidebarOpen && <div className="fixed inset-0  bg-opacity-40 z-40 lg:hidden" />}
      
      {/* Sidebar */}
      <aside
        ref={sidebarRef}
        className={`fixed lg:relative w-72 bg-white h-full flex flex-col z-50 transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 transition-transform duration-300 ease-in-out shadow-xl border-r`}
      >
        <div className="flex items-center justify-between p-6 border-b">
          <Link to="/admin/dashboard" className="flex items-center">
            <div className="w-8 h-8 rounded-md bg-blue-600 flex items-center justify-center mr-3" />
            <span className="text-xl font-bold text-gray-800">Photography Admin</span>
          </Link>
          <button className="lg:hidden text-gray-500" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        {/* Search */}
        <div className="px-4 pt-4 hidden lg:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border text-sm focus:ring focus:border-blue-500"
            />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {filteredLinks.map((section, idx) => (
            <div key={idx}>
              <p className="text-xs font-semibold text-gray-500 uppercase px-4 mb-2">{section.section}</p>
              {section.links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={handleLinkClick}
                  className={`flex items-center py-2.5 px-4 rounded transition duration-200 mb-1 ${
                    location.pathname === link.to
                      ? "bg-indigo-700 text-white"
                      : "hover:bg-indigo-700 hover:text-white"
                  }`}
                >
                  {renderIcon(link.icon)}
                  <span>{link.label}</span>
                </Link>
              ))}
            </div>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t">
          <button
            onClick={handleLogout}
            className="flex items-center py-2.5 px-4 w-full text-left hover:bg-indigo-700 hover:text-white rounded"
          >
            <LogOut className="w-5 h-5 text-indigo-500 mr-2" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm px-6 py-3 flex justify-between items-center">
          <button
            className="text-gray-600 lg:hidden mr-4"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50">
          <div className="container mx-auto p-4">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default SideBar;