import React, { useEffect, useState } from 'react';
import { FiSearch, FiSlash, FiCheckCircle, FiTrash2, FiUser } from 'react-icons/fi';
import toast from 'react-hot-toast';
import Badge from '../../components/common/Badge';
import Modal from '../../components/dashboard/Modal';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { SkeletonList, SkeletonTableRow } from '../../components/common/Skeleton';
import { useAdminStore } from '../../store/adminStore';
import { formatRelativeTime } from '../../utils/formatters';

const AdminUsersPage = () => {
  const { users, isLoading, fetchUsers, banUser, unbanUser, deleteUser } = useAdminStore();
  const [search, setSearch] = useState('');
  const [banningUser, setBanningUser] = useState(null);
  const [banReason, setBanReason] = useState('');
  const [deletingUser, setDeletingUser] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => fetchUsers({ search }), 350);
    return () => clearTimeout(timer);
  }, [search]);

  const handleBan = async () => {
    try {
      await banUser(banningUser.id, banReason);
      toast.success('User banned');
      setBanningUser(null);
      setBanReason('');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to ban user');
    }
  };

  const handleUnban = async (id) => {
    try {
      await unbanUser(id);
      toast.success('User unbanned');
    } catch (error) {
      toast.error('Failed to unban user');
    }
  };

  const handleDelete = async () => {
    try {
      await deleteUser(deletingUser.id);
      toast.success('User deleted');
      setDeletingUser(null);
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to delete user');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="font-display font-bold text-xl sm:text-2xl">User Management</h1>
        <div className="relative w-full sm:w-64">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users..."
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-9 pr-4 py-2.5 text-sm outline-none"
          />
        </div>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 card-shadow overflow-hidden overflow-x-auto">
        <table className="w-full text-sm min-w-[600px]">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 text-left text-xs text-slate-400 uppercase">
              <th className="px-5 py-4">User</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Joined</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={4}>
                  <SkeletonList count={5} ItemComponent={SkeletonTableRow} />
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-5 py-10 text-center text-slate-400">
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((u) => (
                <tr key={u.id} className="border-b border-slate-50 dark:border-slate-800/60 last:border-none">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      {u.avatar ? (
                        <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-xs font-semibold">
                          {u.name?.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                        </div>
                      )}
                      <div>
                        <p className="font-medium">{u.name}</p>
                        <p className="text-xs text-slate-400">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <Badge color={u.isBanned ? 'slate' : 'green'}>{u.isBanned ? 'Banned' : 'Active'}</Badge>
                    {u.role === 'admin' && (
                      <Badge color="primary" className="ml-1">
                        Admin
                      </Badge>
                    )}
                  </td>
                  <td className="px-5 py-4 text-slate-400">{formatRelativeTime(u.createdAt)}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      {u.role !== 'admin' && (
                        <>
                          {u.isBanned ? (
                            <button
                              onClick={() => handleUnban(u.id)}
                              className="w-8 h-8 rounded-lg flex items-center justify-center text-green-500 hover:bg-green-50 dark:hover:bg-green-500/10"
                              title="Unban"
                            >
                              <FiCheckCircle size={15} />
                            </button>
                          ) : (
                            <button
                              onClick={() => setBanningUser(u)}
                              className="w-8 h-8 rounded-lg flex items-center justify-center text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-500/10"
                              title="Ban"
                            >
                              <FiSlash size={15} />
                            </button>
                          )}
                          <button
                            onClick={() => setDeletingUser(u)}
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                            title="Delete"
                          >
                            <FiTrash2 size={15} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Modal isOpen={!!banningUser} onClose={() => setBanningUser(null)} title="Ban User">
        <div className="space-y-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Ban <strong>{banningUser?.name}</strong>? They won't be able to log in.
          </p>
          <Input label="Reason (optional)" value={banReason} onChange={(e) => setBanReason(e.target.value)} />
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setBanningUser(null)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleBan} className="flex-1 !bg-amber-500 !bg-none">
              Ban User
            </Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={!!deletingUser} onClose={() => setDeletingUser(null)} title="Delete User">
        <div className="space-y-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Permanently delete <strong>{deletingUser?.name}</strong> and all their links? This cannot be undone.
          </p>
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setDeletingUser(null)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleDelete} className="flex-1" style={{ background: '#ef4444' }}>
              Delete Permanently
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AdminUsersPage;