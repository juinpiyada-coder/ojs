import React, { useEffect, useState } from 'react';
import { FaUserGraduate, FaSearch, FaSyncAlt } from 'react-icons/fa';
import { apiFetch } from '../../../utils/api';

const AuthorPanel = () => {
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');

  const fetchAuthors = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await apiFetch('/articles/submitted-authors');
      setAuthors(res?.data || []);
    } catch (err) {
      console.error('Failed to fetch submitted authors:', err);
      setError('Failed to load submitted authors.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAuthors();
  }, []);

  const filteredAuthors = authors.filter((a) => {
    const q = searchTerm.toLowerCase();
    return (
      !q ||
      (a.display_name || '').toLowerCase().includes(q) ||
      (a.email || '').toLowerCase().includes(q) ||
      (a.affiliation || '').toLowerCase().includes(q) ||
      (a.user_designation || '').toLowerCase().includes(q) ||
      (a.whatsapp_number || '').toLowerCase().includes(q) ||
      (a.citizenship || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 min-w-0 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <FaUserGraduate className="text-blue-700" />
            Author Panel (Submitted Papers)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            All authors who have submitted manuscripts, with their complete registration details.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search name, email, affiliation..."
              className="pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
            />
          </div>
          <button
            type="button"
            onClick={fetchAuthors}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
          >
            <FaSyncAlt className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
          {error}
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden w-full">
        <div className="px-5 py-3.5 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
          <h3 className="text-sm font-bold text-slate-900">Submitted Authors</h3>
          <span className="text-xs text-slate-500 font-medium">
            Showing {filteredAuthors.length} {filteredAuthors.length === 1 ? 'author' : 'authors'}
          </span>
        </div>

        <div className="overflow-x-auto overflow-y-auto max-h-[70vh] w-full">
          <table className="w-full min-w-max text-left text-xs table-auto">
            <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 z-10">
              <tr>
                <th className="px-2.5 py-3 font-bold text-slate-600 uppercase tracking-wider text-center whitespace-nowrap">ID</th>
                <th className="px-2.5 py-3 font-bold text-slate-600 uppercase tracking-wider whitespace-nowrap">Author</th>
                <th className="px-2.5 py-3 font-bold text-slate-600 uppercase tracking-wider whitespace-nowrap">Gender</th>
                <th className="px-2.5 py-3 font-bold text-slate-600 uppercase tracking-wider whitespace-nowrap">Citizenship</th>
                <th className="px-2.5 py-3 font-bold text-slate-600 uppercase tracking-wider whitespace-nowrap">Affiliation / Department</th>
                <th className="px-2.5 py-3 font-bold text-slate-600 uppercase tracking-wider whitespace-nowrap">Institute ID</th>
                <th className="px-2.5 py-3 font-bold text-slate-600 uppercase tracking-wider whitespace-nowrap">WhatsApp</th>
                <th className="px-2.5 py-3 font-bold text-slate-600 uppercase tracking-wider whitespace-nowrap">Identity Proof</th>
                <th className="px-2.5 py-3 font-bold text-slate-600 uppercase tracking-wider whitespace-nowrap">Designation</th>
                <th className="px-2.5 py-3 font-bold text-slate-600 uppercase tracking-wider text-center whitespace-nowrap">Papers</th>
                <th className="px-2.5 py-3 font-bold text-slate-600 uppercase tracking-wider text-center whitespace-nowrap">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="11" className="py-12 text-center text-slate-500">
                    Loading authors...
                  </td>
                </tr>
              ) : filteredAuthors.length === 0 ? (
                <tr>
                  <td colSpan="11" className="py-12 text-center text-slate-400 italic">
                    No submitted authors found.
                  </td>
                </tr>
              ) : (
                filteredAuthors.map((author, idx) => (
                  <tr
                    key={author.user_id}
                    className={`hover:bg-slate-50 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}
                  >
                    <td className="px-2.5 py-3 font-mono font-bold text-slate-500 text-center">
                      #{author.user_id}
                    </td>
                    <td className="px-2.5 py-3">
                      <p className="font-bold text-slate-900 text-xs whitespace-nowrap">{author.display_name || '—'}</p>
                      <p className="text-[11px] text-slate-500 whitespace-nowrap">{author.email || '—'}</p>
                    </td>
                    <td className="px-2.5 py-3 text-slate-700 whitespace-nowrap">
                      {author.gender || <span className="text-slate-400 italic">—</span>}
                    </td>
                    <td className="px-2.5 py-3 text-slate-700 whitespace-nowrap">
                      {author.citizenship || <span className="text-slate-400 italic">—</span>}
                    </td>
                    <td className="px-2.5 py-3">
                      {author.affiliation ? (
                        <p className="text-[11px] text-slate-700 font-medium max-w-[200px] truncate" title={author.affiliation}>
                          {author.affiliation}
                        </p>
                      ) : (
                        <span className="text-slate-400 italic">—</span>
                      )}
                    </td>
                    <td className="px-2.5 py-3 font-mono text-[11px] text-slate-700 whitespace-nowrap">
                      {author.institute_id_number || <span className="text-slate-400 italic">—</span>}
                    </td>
                    <td className="px-2.5 py-3 text-slate-700 whitespace-nowrap">
                      {author.whatsapp_number || <span className="text-slate-400 italic">—</span>}
                    </td>
                    <td className="px-2.5 py-3 whitespace-nowrap">
                      {author.identity_proof_type || author.identity_proof_number ? (
                        <div>
                          <span className="text-[11px] font-semibold text-slate-800">
                            {author.identity_proof_type || 'ID'}
                          </span>
                          {author.identity_proof_number && (
                            <p className="text-[10px] font-mono text-slate-500">{author.identity_proof_number}</p>
                          )}
                        </div>
                      ) : (
                        <span className="text-slate-400 italic">—</span>
                      )}
                    </td>
                    <td className="px-2.5 py-3 whitespace-nowrap">
                      {author.user_designation ? (
                        <span className="inline-block bg-blue-50 text-blue-900 text-[10px] font-bold px-2 py-0.5 rounded border border-blue-200">
                          {author.user_designation}
                        </span>
                      ) : (
                        <span className="text-slate-400 italic">—</span>
                      )}
                    </td>
                    <td className="px-2.5 py-3 text-center">
                      <span className="inline-block bg-slate-100 text-slate-800 font-bold text-[11px] px-2 py-0.5 rounded border border-slate-200">
                        {author.total_submissions}
                      </span>
                    </td>
                    <td className="px-2.5 py-3 text-center whitespace-nowrap">
                      <span
                        className={`inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${
                          author.account_status === 'active'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : 'bg-amber-50 text-amber-800 border-amber-200'
                        }`}
                      >
                        {author.account_status || 'unknown'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AuthorPanel;
