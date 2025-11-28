import React, { useState } from 'react';
import './App.css';
import { 
  Trash2, 
  MapPin, 
  User, 
  CheckCircle, 
  Clock, 
  LogOut, 
  LayoutDashboard, 
  Truck, 
  Plus,
  Users
} from 'lucide-react';

// --- MOCK DATA ---
const INITIAL_BOOKINGS = [
  { id: 1, type: 'Organic', address: '123 Green St', status: 'Pending', date: '2023-10-25', userId: 'u1' },
  { id: 2, type: 'Electronic', address: '45 Tech Blvd', status: 'Assigned', date: '2023-10-26', userId: 'u2', workerId: 'w1' },
  { id: 3, type: 'Plastic', address: '88 Ocean Dr', status: 'Completed', date: '2023-10-24', userId: 'u1', workerId: 'w1' },
];

const USERS = {
  user: { name: 'Alex Resident', role: 'user', email: 'alex@home.com' },
  worker: { name: 'Sam Collector', role: 'worker', email: 'sam@work.com' },
  admin: { name: 'Admin Control', role: 'admin', email: 'admin@city.com' }
};

// Layout component
const Layout = ({ children, user, onLogout }) => (
  <div className="min-h-screen bg-gray-50">
    <nav className="bg-emerald-600 text-white shadow-lg p-4 flex justify-between">
      <div className="flex items-center gap-2">
        <Trash2 /> <h1 className="font-bold text-xl">EcoWaste Connect</h1>
      </div>

      <div className="flex gap-4 items-center">
        <div className="hidden md:flex flex-col text-right">
          <span>{user.name}</span>
          <span className="text-xs bg-emerald-700 px-2 rounded-full">{user.role}</span>
        </div>

        <button onClick={onLogout} className="hover:bg-emerald-700 p-2 rounded-full">
          <LogOut />
        </button>
      </div>
    </nav>

    <main className="max-w-6xl mx-auto p-6">{children}</main>
  </div>
);

// ---------------- USER DASHBOARD ----------------
const UserDashboard = ({ bookings, onAddBooking, user }) => {
  const [showForm, setShowForm] = useState(false);
  const [newBooking, setNewBooking] = useState({ type: 'Household', address: '' });

  const myBookings = bookings.filter(
    b => b.userId === user.email || b.userId === "u1"
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddBooking({ ...newBooking, userId: user.email });
    setShowForm(false);
    setNewBooking({ type: 'Household', address: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between">
        <h2 className="text-2xl font-bold">My Requests</h2>
        <button onClick={() => setShowForm(!showForm)} className="bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center gap-2">
          <Plus size={16} /> Schedule Pickup
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md space-y-4">
          <div>
            <label className="text-sm">Waste Type</label>
            <select 
              className="w-full p-2 border rounded"
              value={newBooking.type}
              onChange={(e) => setNewBooking({ ...newBooking, type: e.target.value })}
            >
              <option>Household</option>
              <option>Plastic/Recyclable</option>
              <option>Electronic Waste</option>
              <option>Construction Debris</option>
            </select>
          </div>

          <div>
            <label className="text-sm">Pickup Address</label>
            <input  
              className="w-full p-2 border rounded"
              required
              value={newBooking.address}
              onChange={(e) => setNewBooking({ ...newBooking, address: e.target.value })}
            />
          </div>

          <div className="flex justify-end gap-4">
            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 bg-gray-100 rounded">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 bg-emerald-600 text-white rounded">
              Confirm
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {myBookings.map(booking => (
          <div key={booking.id} className="bg-white p-5 rounded-xl shadow border">

            <span className={`px-3 py-1 text-xs rounded-full ${
              booking.status === "Completed" ? "bg-green-100 text-green-700" :
              booking.status === "Assigned" ? "bg-blue-100 text-blue-700" :
              "bg-yellow-100 text-yellow-700"
            }`}>
              {booking.status}
            </span>

            <h4 className="font-bold mt-3 flex items-center gap-2">
              <Trash2 size={16} className="text-emerald-600" /> {booking.type}
            </h4>

            <p className="text-sm mt-2 flex gap-2">
              <MapPin size={16} /> {booking.address}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------------- WORKER DASHBOARD ----------------
const WorkerDashboard = ({ bookings, onUpdateStatus, user }) => {
  const workerId = user.email;

  const available = bookings.filter(b => b.status === 'Pending');
  const assigned = bookings.filter(b => b.workerId === workerId && b.status !== 'Completed');

  return (
    <div className="space-y-8">
      {/* Active Jobs */}
      <section>
        <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
          <Truck /> My Active Assignments
        </h2>

        {assigned.length === 0 && (
          <p className="text-gray-500 italic bg-white p-4 rounded">No active jobs</p>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          {assigned.map(job => (
            <div key={job.id} className="bg-white p-5 rounded-xl shadow border-l-4 border-emerald-500">
              <div className="flex justify-between">
                <h4 className="font-bold">{job.type}</h4>
                <span className="text-xs bg-blue-100 px-2 rounded">Assigned</span>
              </div>

              <p className="mt-2 flex gap-2 text-gray-600">
                <MapPin size={16} /> {job.address}
              </p>

              <div className="mt-4 flex justify-between">
                <button className="text-emerald-600">Get Directions</button>
                <button 
                  onClick={() => onUpdateStatus(job.id, 'Completed')}
                  className="bg-emerald-600 text-white px-4 py-1 rounded"
                >
                  Complete
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Available Jobs */}
      <section>
        <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
          <MapPin /> Available Jobs
        </h2>

        <table className="w-full bg-white rounded-xl shadow text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3">Type</th>
              <th className="p-3">Location</th>
              <th className="p-3">Date</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {available.map(job => (
              <tr key={job.id} className="border-b">
                <td className="p-3">{job.type}</td>
                <td className="p-3">{job.address}</td>
                <td className="p-3">{job.date}</td>
                <td className="p-3">
                  <button 
                    onClick={() => onUpdateStatus(job.id, 'Assigned', workerId)}
                    className="text-emerald-600 border border-emerald-600 px-3 py-1 rounded"
                  >
                    Accept
                  </button>
                </td>
              </tr>
            ))}

            {available.length === 0 && (
              <tr><td colSpan="4" className="p-6 text-center text-gray-500">No jobs</td></tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
};

// ---------------- ADMIN DASHBOARD ----------------
const AdminDashboard = ({ bookings }) => {
  const stats = {
    total: bookings.length,
    completed: bookings.filter(b => b.status === 'Completed').length,
    pending: bookings.filter(b => b.status === 'Pending').length,
    workers: 10
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">System Overview</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded shadow">
          Total Requests: <b>{stats.total}</b>
        </div>
        <div className="bg-white p-4 rounded shadow">
          Completed: <b>{stats.completed}</b>
        </div>
        <div className="bg-white p-4 rounded shadow">
          Pending: <b>{stats.pending}</b>
        </div>
        <div className="bg-white p-4 rounded shadow">
          Active Workers: <b>{stats.workers}</b>
        </div>
      </div>
    </div>
  );
};

// ---------------- MAIN APP ----------------
export default function App() {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);

  const login = (role) => setUser(USERS[role]);
  const logout = () => setUser(null);

  const addBooking = (data) => {
    setBookings([
      { id: Date.now(), date: new Date().toISOString().split("T")[0], status: "Pending", ...data },
      ...bookings
    ]);
  };

  const updateStatus = (id, status, workerId = null) => {
    setBookings(bookings.map(b => 
      b.id === id ? { ...b, status, workerId: workerId || b.workerId } : b
    ));
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-200">
        <div className="p-10 bg-white rounded-xl shadow-xl w-[350px] space-y-4">
          <h1 className="text-center text-2xl font-bold mb-4">EcoWaste Login</h1>

          <button onClick={() => login("user")} className="w-full p-3 bg-emerald-600 text-white rounded-lg">
            Login as User
          </button>
          <button onClick={() => login("worker")} className="w-full p-3 bg-blue-600 text-white rounded-lg">
            Login as Worker
          </button>
          <button onClick={() => login("admin")} className="w-full p-3 bg-gray-800 text-white rounded-lg">
            Login as Admin
          </button>
        </div>
      </div>
    );
  }

  return (
    <Layout user={user} onLogout={logout}>
      {user.role === "user" && <UserDashboard bookings={bookings} user={user} onAddBooking={addBooking} />}
      {user.role === "worker" && <WorkerDashboard bookings={bookings} user={user} onUpdateStatus={updateStatus} />}
      {user.role === "admin" && <AdminDashboard bookings={bookings} />}
    </Layout>
  );
}
