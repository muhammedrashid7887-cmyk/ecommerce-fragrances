
import {
  Search,
  Users as UsersIcon,
  UserCheck,
  UserX,
  Ban,
  LockKeyhole,
} from "lucide-react";

import { toggleBlockUser } from "../../services/authService";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../../services/authService";

function Users() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);


  const queryClient = useQueryClient()

  const {
    data: users = [],
    isPending,
    isError,
  } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  const ToggleUsers = useMutation({
  
    mutationFn : toggleBlockUser,

    onSuccess : (()=>{
      queryClient.invalidateQueries({
        queryKey : ["users"]
      })
    
    })
    
  })

  const activeUsers = users.filter((user) => !user.isBlocked);
  const blockedUsers = users.filter((user) => user.isBlocked);

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.FullName?.toLowerCase().includes(search.toLowerCase()) ||
      user.Email?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      status === "all" ||
      (status === "active" && !user.isBlocked) ||
      (status === "blocked" && user.isBlocked);

    return matchesSearch && matchesStatus;
  });

  // Pagination
  const perPage = 6;
  const totalPages = Math.ceil(filteredUsers.length / perPage);
  const currentPage = Math.min(page, totalPages || 1);

  const currentUsers = filteredUsers.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  const stats = [
    {
      title: "Total Users",
      Icon: UsersIcon,
      value: users.length,
      bg: "bg-[#F7E9DE]",
      color: "text-[#30251F]",
    },
    {
      title: "Active Users",
      Icon: UserCheck,
      value: activeUsers.length,
      bg: "bg-[#EAF1E1]",
      color: "text-[#39732E]",
    },
    {
      title: "Blocked Users",
      Icon: UserX,
      value: blockedUsers.length,
      bg: "bg-[#FBE5E3]",
      color: "text-[#B73E35]",
    },
  ];

  if (isPending)
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-10 h-10 border-4 border-[#E8DCD2] border-t-[#30251F] rounded-full animate-spin"></div>

        <p className="text-sm text-[#806B57]">
          Loading users...
        </p>
      </div>
    );

  if (isError)
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
        <UserX size={35} className="text-red-500" />

        <h2 className="font-serif text-xl text-[#30251F]">
          Failed to load users
        </h2>

        <p className="text-sm text-[#806B57]">
          Please try again later.
        </p>
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto">

      {/* Heading */}
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-[#30251F]">
          User Management
        </h1>

        <p className="text-sm text-[#9B8066] mt-2">
          Manage your registered customers.
        </p>
      </div>

      {/* User Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-7">
        {stats.map(({ title, Icon, value, bg, color }) => (
          <div
            key={title}
            className="bg-white border border-[#D8D0C4] p-6 flex items-center gap-5 rounded-xl"
          >
            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center ${bg}`}
            >
              <Icon
                size={25}
                className={color}
                strokeWidth={1.7}
              />
            </div>

            <div>
              <p className="text-sm text-[#806B57] mb-1">
                {title}
              </p>

              <h2 className="font-serif text-3xl text-[#30251F]">
                {value}
              </h2>
            </div>
          </div>
        ))}
      </div>

      {/* Search and Filter */}
      <div className="bg-white border border-[#D8D0C4] rounded-xl p-4 mb-6">
        <div className="flex flex-col sm:flex-row justify-between gap-4">

          <div className="flex items-center gap-3 border border-[#D8D0C4] rounded-lg px-4 py-3 w-full sm:max-w-md">
            <Search
              size={19}
              className="text-[#806B57]"
            />

            <input
              type="text"
              placeholder="Search users by name or email..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full bg-transparent outline-none text-sm text-[#30251F] placeholder:text-[#9B8066]"
            />
          </div>

          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            className="border border-[#D8D0C4] rounded-lg px-4 py-3 text-sm text-[#30251F] bg-transparent outline-none"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="blocked">Blocked</option>
          </select>

        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white border border-[#D8D0C4] rounded-xl overflow-x-auto">

        <table className="w-full min-w-150 text-left">
          <thead className="bg-[#F5E8DE] border-b border-[#E8DCD2]">
            <tr className="text-sm text-[#30251F]">
              <th className="px-6 py-4 font-medium">
                Name
              </th>

              <th className="px-6 py-4 font-medium">
                Email
              </th>

              <th className="px-6 py-4 font-medium">
                Status
              </th>

              <th className="px-6 py-4 font-medium">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#EEE5DD]">
            {currentUsers.map((user) => (
              <tr
                key={user.id}
                className="hover:bg-[#FAF8F3] transition"
              >
                {/* Name */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">

                    <div className="w-10 h-10 rounded-full bg-[#F2E6DC] flex items-center justify-center text-[#806B57] font-medium">
                      {user.FullName?.charAt(0).toUpperCase()}
                    </div>

                    <span className="font-medium text-sm text-[#30251F]">
                      {user.FullName}
                    </span>

                  </div>
                </td>

                {/* Email */}
                <td className="px-6 py-4 text-sm text-[#62564D]">
                  {user.Email}
                </td>

                {/* Status */}
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                      user.isBlocked
                        ? "bg-red-50 text-red-600"
                        : "bg-green-50 text-green-700"
                    }`}
                  >
                    {user.isBlocked ? "Blocked" : "Active"}
                  </span>
                </td>

                {/* Block / Unblock */}
                
                <td className="px-6 py-4">
                  {user.isBlocked ? (
                    <button
                     onClick={() => ToggleUsers.mutate(user)}
                      type="button"
                      className="flex items-center gap-2 border border-green-600 text-green-700 px-4 py-2 rounded-lg text-sm hover:bg-green-50 transition"
                    >
                      <LockKeyhole size={16} />
                      Unblock
                    </button>
                  ) : (
                    <button
                    onClick={() => ToggleUsers.mutate(user)}
                      type="button"
                      className="flex items-center gap-2 border border-red-400 text-red-700 px-4 py-2 rounded-lg text-sm hover:bg-red-50 transition"
                    >
                      <Ban size={16} />
                      Block
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Empty State */}
        {filteredUsers.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-[#9B8066]">
            <UsersIcon
              size={35}
              strokeWidth={1.3}
            />

            <p className="text-sm mt-4">
              No users to display.
            </p>
          </div>
        )}

      </div>

      {/* Pagination */}
      <div className="flex justify-end items-center gap-3 mt-6">

        <button
          type="button"
          className="border border-[#D8D0C4] px-4 py-2 text-xs text-[#806B57] disabled:opacity-50"
          onClick={() => setPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        <span className="text-xs text-[#30251F]">
          Page {currentPage}/{totalPages || 1}
        </span>

        <button
          type="button"
          className="border border-[#D8D0C4] px-4 py-2 text-xs text-[#806B57] disabled:opacity-50"
          onClick={() => setPage(currentPage + 1)}
          disabled={currentPage >= totalPages}
        >
          Next
        </button>

      </div>

    </div>
  );
}

export default Users;
