import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Settings, Plus, MoreVertical, TrendingUp, Clock, CheckCircle, XCircle } from 'lucide-react';
import { BottomNav } from '../../components/Navigation/BottomNav';

export const SellerDashboardScreen: React.FC = () => {
  const { navigateTo, profile, sellerListings, orders, acceptOrder, declineOrder } = useAppState();

  return (
    <div className="min-h-full bg-slate-50 pb-24 text-slate-900">
      {/* Dark Curved Top Header */}
      <div className="bg-[#0b1320] text-white px-6 pt-7 pb-8 rounded-b-[36px] shadow-lg">
        <div className="flex items-start justify-between mb-6">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400">
              SELLER DASHBOARD
            </span>
            <h1 className="text-2xl font-black text-white mt-1">
              {profile.name ? profile.name.split(' ')[0] : 'Juma'}’s Farm Store
            </h1>
          </div>

          <button
            onClick={() => navigateTo('profile')}
            className="w-11 h-11 rounded-2xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-200 active:scale-95 transition-all"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>

        {/* Two Dark Stat Cards */}
        <div className="grid grid-cols-2 gap-3">
          {/* Card 1: Total Sales */}
          <div className="bg-slate-800/80 border border-slate-700/60 rounded-3xl p-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              TOTAL SALES
            </span>
            <div className="text-2xl font-black text-white mt-1">
              Ksh 42.8k
            </div>
            <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-400 mt-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+12%</span>
            </div>
          </div>

          {/* Card 2: Pending Orders */}
          <div className="bg-slate-800/80 border border-slate-700/60 rounded-3xl p-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              PENDING ORDERS
            </span>
            <div className="text-2xl font-black text-white mt-1">
              08
            </div>
            <div className="flex items-center gap-1 text-[11px] font-bold text-amber-400 mt-1">
              <Clock className="w-3.5 h-3.5" />
              <span>Needs attention</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 space-y-6 pt-5">
        {/* Section: My Active Listings */}
        <div>
          <div className="flex items-center justify-between mb-3.5 px-1">
            <h3 className="font-extrabold text-lg text-slate-900">
              My Active Listings
            </h3>

            <button
              onClick={() => navigateTo('listing_step_1')}
              className="bg-[#134e36] hover:bg-[#0f3e2b] text-white px-3.5 py-2 rounded-2xl font-bold text-xs flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Add New</span>
            </button>
          </div>

          <div className="space-y-3">
            {sellerListings.map((item) => {
              const isActive = item.status === 'ACTIVE';
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl p-3.5 shadow-sm border border-slate-100 flex items-center gap-3.5 hover:border-emerald-200 transition-all"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 rounded-2xl object-cover shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm text-slate-900 truncate">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">
                      {item.stock}
                    </p>

                    <div className="flex items-center gap-2 mt-2">
                      <span
                        className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
                          isActive
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {item.status}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium">
                        {item.listedDaysAgo}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => alert(`Options for ${item.title}: Edit, Mark sold, Delete`)}
                    className="w-9 h-9 rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-400 shrink-0"
                  >
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section: Recent Orders */}
        <div>
          <h3 className="font-extrabold text-lg text-slate-900 mb-3.5 px-1">
            Recent Orders
          </h3>

          <div className="space-y-3">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-3xl p-5 shadow-sm border-l-4 border-l-[#c2410c] border border-slate-100 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-extrabold text-base text-slate-900">
                      {order.orderNumber}
                    </h4>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">
                      By {order.buyerName} · {order.timeAgo}
                    </p>
                  </div>

                  <span
                    className={`text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase ${
                      order.status === 'Accepted'
                        ? 'bg-emerald-100 text-emerald-800'
                        : order.status === 'Declined'
                        ? 'bg-slate-100 text-slate-500'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="flex items-baseline justify-between pt-1 border-t border-slate-100">
                  <span className="text-sm font-semibold text-slate-700">
                    {order.cropTitle}
                  </span>
                  <span className="text-lg font-black text-[#134e36]">
                    Ksh {order.totalPrice.toLocaleString()}
                  </span>
                </div>

                {order.status === 'New' && (
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      onClick={() => acceptOrder(order.id)}
                      className="bg-[#134e36] hover:bg-[#0f3e2b] text-white py-3 rounded-2xl font-bold text-xs shadow-sm active:scale-95 transition-all flex items-center justify-center gap-1.5"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>Accept Order</span>
                    </button>

                    <button
                      onClick={() => declineOrder(order.id)}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-2xl font-bold text-xs active:scale-95 transition-all flex items-center justify-center gap-1.5"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>Decline</span>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};
