import React, { useState } from "react";
import { 
  BarChart3, 
  Briefcase, 
  Users, 
  TrendingUp, 
  DollarSign, 
  Calendar,
  LayoutDashboard,
  Settings,
  Bell
} from "lucide-react";
import { motion } from "framer-motion";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";

import Card from "../../components/card/Card";
import "./dashboard.css";

// Register ChartJS Components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

// --- Dummy Data Options ---

const barChartData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  datasets: [
    {
      label: "Completed Projects",
      data: [2, 3, 1, 4, 2, 5, 4, 6, 3, 5, 7, 4],
      backgroundColor: "#6366f1",
      borderRadius: 4,
    },
  ],
};

const doughnutData = {
  labels: ["Full-Stack MERN", "Frontend/React", "Backend APIs", "Mobile Apps"],
  datasets: [
    {
      data: [45, 30, 15, 10],
      backgroundColor: [
        "#6366f1", // Indigo
        "#06b6d4", // Cyan
        "#f59e0b", // Amber
        "#ef4444", // Red
      ],
      borderWidth: 0,
      hoverOffset: 4,
    },
  ],
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        color: '#71717a',
        font: { family: 'Inter' }
      }
    }
  },
  scales: {
    x: {
      grid: { display: false }
    },
    y: {
      grid: { color: 'rgba(0,0,0,0.05)' }
    }
  }
};

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'right',
      labels: {
        color: '#71717a',
        font: { family: 'Inter', size: 13 }
      }
    }
  },
  cutout: '70%'
};

const DashboardPage = () => {
    const [activeTab, setActiveTab] = useState("overview");

    return (
        <div className="dashboard-layout">
            
            {/* Sidebar Navigation */}
            <aside className="dashboard-sidebar glass">
                <div className="sidebar-brand">
                    <h2>Analytics.</h2>
                </div>
                
                <nav className="sidebar-nav">
                    <button 
                        className={`nav-btn ${activeTab === 'overview' ? 'active' : ''}`}
                        onClick={() => setActiveTab('overview')}
                    >
                        <LayoutDashboard size={20} />
                        <span>Overview</span>
                    </button>
                    <button 
                        className={`nav-btn ${activeTab === 'projects' ? 'active' : ''}`}
                        onClick={() => setActiveTab('projects')}
                    >
                        <Briefcase size={20} />
                        <span>Client Projects</span>
                    </button>
                    <button 
                        className={`nav-btn ${activeTab === 'earnings' ? 'active' : ''}`}
                        onClick={() => setActiveTab('earnings')}
                    >
                        <DollarSign size={20} />
                        <span>Earnings</span>
                    </button>
                    <button 
                        className={`nav-btn ${activeTab === 'analytics' ? 'active' : ''}`}
                        onClick={() => setActiveTab('analytics')}
                    >
                        <BarChart3 size={20} />
                        <span>Reports</span>
                    </button>
                </nav>

                <div className="sidebar-bottom">
                    <button className="nav-btn">
                        <Settings size={20} />
                        <span>Settings</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="dashboard-main">
                {/* Header */}
                <header className="dashboard-topbar">
                    <div className="topbar-welcome">
                        <h1>Welcome back, Weldeamlak</h1>
                        <p>Here is what's happening with your freelance business today.</p>
                    </div>
                    <div className="topbar-actions">
                        <button className="icon-action-btn glass">
                            <Calendar size={18} />
                            <span>This Year</span>
                        </button>
                        <button className="icon-action-btn glass">
                            <Bell size={18} />
                        </button>
                    </div>
                </header>

                {/* Render Overview Tab */}
                {activeTab === 'overview' && (
                    <>
                        {/* Quick Stats Row */}
                        <div className="analytics-quick-stats">
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                                <Card className="glass-card stat-card-minimal">
                                    <div className="stat-header">
                                        <h3>Total Projects</h3>
                                        <div className="stat-icon-wrapper blue"><Briefcase size={18} /></div>
                                    </div>
                                    <div className="stat-body">
                                        <h2>46</h2>
                                        <span className="trend positive">+12% from last year</span>
                                    </div>
                                </Card>
                            </motion.div>

                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                                <Card className="glass-card stat-card-minimal">
                                    <div className="stat-header">
                                        <h3>Active Clients</h3>
                                        <div className="stat-icon-wrapper cyan"><Users size={18} /></div>
                                    </div>
                                    <div className="stat-body">
                                        <h2>14</h2>
                                        <span className="trend positive">+3 this month</span>
                                    </div>
                                </Card>
                            </motion.div>

                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                                <Card className="glass-card stat-card-minimal">
                                    <div className="stat-header">
                                        <h3>Success Rate</h3>
                                        <div className="stat-icon-wrapper amber"><TrendingUp size={18} /></div>
                                    </div>
                                    <div className="stat-body">
                                        <h2>99.2%</h2>
                                        <span className="trend stable">Consistent rating</span>
                                    </div>
                                </Card>
                            </motion.div>
                        </div>

                        {/* Charts Grid Row */}
                        <div className="analytics-charts-grid">
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                                <Card className="glass-card chart-card" title="Project Completion Rate">
                                    <div className="chart-container-bar">
                                        <Bar data={barChartData} options={chartOptions} />
                                    </div>
                                </Card>
                            </motion.div>

                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                                <Card className="glass-card chart-card" title="Project Types Distribution">
                                    <div className="chart-container-doughnut">
                                        <Doughnut data={doughnutData} options={doughnutOptions} />
                                    </div>
                                </Card>
                            </motion.div>
                        </div>

                        {/* Recent Activity Mini-table */}
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="recent-clients-section">
                            <Card className="glass-card" title="Recent Client Hand-offs">
                                <div className="client-table-scroll">
                                    <table className="client-table">
                                        <thead>
                                            <tr>
                                                <th>Project Name</th>
                                                <th>Client</th>
                                                <th>Type</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td><strong>SkillHub Education LMS</strong></td>
                                                <td>EdTech Startup</td>
                                                <td>Full-Stack (MERN)</td>
                                                <td><span className="status-badge complete">Completed</span></td>
                                            </tr>
                                            <tr>
                                                <td><strong>LifeBoard Analytics Suite</strong></td>
                                                <td>Private Enterprise</td>
                                                <td>React & Node.js</td>
                                                <td><span className="status-badge complete">Completed</span></td>
                                            </tr>
                                            <tr>
                                                <td><strong>Real Estate Platform API</strong></td>
                                                <td>Property Management Co.</td>
                                                <td>Backend API</td>
                                                <td><span className="status-badge progress">In Progress</span></td>
                                            </tr>
                                            <tr>
                                                <td><strong>E-Commerce Dashboard Redux</strong></td>
                                                <td>Retail Client</td>
                                                <td>Frontend (React)</td>
                                                <td><span className="status-badge review">Under Review</span></td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </Card>
                        </motion.div>
                    </>
                )}

                {/* Other Tabs Placeholders */}
                {activeTab === 'projects' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="tab-placeholder">
                        <Card className="glass-card">
                            <h2>Client Projects</h2>
                            <p className="placeholder-text">Detailed view of all active and past client projects goes here. Includes CRM integration and invoicing status.</p>
                        </Card>
                    </motion.div>
                )}

                {activeTab === 'earnings' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="tab-placeholder">
                        <Card className="glass-card">
                            <h2>Earnings Ledger</h2>
                            <p className="placeholder-text">Financial dashboard. Yearly revenue breakdown, outstanding invoices, and projected quarter revenue will be configured here.</p>
                        </Card>
                    </motion.div>
                )}

                {activeTab === 'analytics' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="tab-placeholder">
                        <Card className="glass-card">
                            <h2>Detailed Analytics & Reports</h2>
                            <p className="placeholder-text">Deep-dive into client acquisition channels, time-to-completion metrics, and other heavy business analytics.</p>
                        </Card>
                    </motion.div>
                )}

            </main>
        </div>
    );
};

export default DashboardPage;
