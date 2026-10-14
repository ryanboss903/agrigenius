import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ArrowLeft, Heart, Share2, MapPin, Star, CheckCircle, Truck, MessageSquare } from 'lucide-react';

export const ProduceDetailScreen: React.FC = () => {
  const { goBack, navigateTo, produceListings, activeProduceId } = useAppState();
  const [isFavorite, setIsFavorite] = useState(false);
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [offerPrice, setOfferPrice] = useState('42');
  const [offerQuantity, setOfferQuantity] = useState('180');
  const [offerSent, setOfferSent] = useState(false);

  const produce = produceListings.find((p) => p.id === activeProduceId) || produceListings[0];

  const handleSendOffer = () => {
    setOfferSent(true);
    setTimeout(() => {
      setShowOfferModal(false);
      setOfferSent(false);
      alert(`Offer of Ksh ${offerPrice}/kg for ${offerQuantity}kg sent directly to ${produce.farmerName || 'Farmer'}!`);
    }, 900);
  };

  return (
    <div className="min-h-full bg-slate-50 pb-28 text-slate-900 relative">
      {/* Top Hero Image */}
      <div className="relative h-72 w-full bg-slate-900">
        <img
          src={produce.image}
          alt={produce.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

        {/* Top Floating Buttons */}
        <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
          <button
            onClick={goBack}
            className="w-10 h-10 rounded-2xl bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-700 shadow-sm hover:bg-white active:scale-95 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="w-10 h-10 rounded-2xl bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-700 shadow-sm hover:bg-white active:scale-95 transition-all"
            >
              <Heart
                className={`w-5 h-5 ${
                  isFavorite ? 'fill-red-500 text-red-500' : 'text-slate-700'
                }`}
              />
            </button>

            <button
              onClick={() => alert('Link copied to share produce listing')}
              className="w-10 h-10 rounded-2xl bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-700 shadow-sm hover:bg-white active:scale-95 transition-all"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Details Sheet */}
      <div className="bg-white rounded-t-3xl -mt-6 relative z-10 px-6 pt-6 pb-4 shadow-xl space-y-6">
        {/* Title, Badge & Price */}
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                VERIFIED FARMER
              </span>
              <div className="flex items-center gap-1 text-xs font-bold text-amber-600">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span>{produce.rating} ({produce.reviewsCount})</span>
              </div>
            </div>

            <h1 className="text-2xl font-black text-slate-900 leading-tight">
              {produce.title}
            </h1>

            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium mt-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>{produce.location}</span>
            </div>
          </div>

          <div className="text-right">
            <div className="text-2xl font-black text-[#134e36]">
              Ksh {produce.price}
            </div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              PER {produce.unit.toUpperCase()}
            </span>
          </div>
        </div>

        {/* 3 Metric Pills */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3 text-center">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
              STOCK
            </span>
            <span className="text-sm font-extrabold text-slate-900">
              {produce.stockKg || 850} kg
            </span>
          </div>

          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3 text-center">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
              MIN ORDER
            </span>
            <span className="text-sm font-extrabold text-slate-900">
              {produce.minOrderKg || 90} kg
            </span>
          </div>

          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3 text-center">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
              HARVEST
            </span>
            <span className="text-sm font-extrabold text-slate-900">
              {produce.harvestDaysAgo || 3} Days ago
            </span>
          </div>
        </div>

        {/* Farmer Bio Card */}
        <div className="bg-white border border-slate-100 rounded-2xl p-3.5 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <img
              src={produce.farmerAvatar || '/assets/samuel_avatar.png'}
              alt={produce.farmerName || 'Farmer'}
              className="w-12 h-12 rounded-full object-cover ring-2 ring-emerald-600/20"
            />
            <div>
              <h4 className="font-extrabold text-sm text-slate-900">
                {produce.farmerName || 'Samuel Karanja'}
              </h4>
              <p className="text-xs text-slate-400 font-medium">
                Joined 2022 · 120 Successful sales
              </p>
            </div>
          </div>

          <button
            onClick={() => navigateTo('profile')}
            className="text-xs font-bold text-[#134e36] hover:underline"
          >
            View Farm
          </button>
        </div>

        {/* About this produce */}
        <div>
          <h3 className="font-extrabold text-sm text-slate-900 mb-2">
            About this produce
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {produce.description ||
              'Freshly harvested and sun-dried to perfection. Our maize is Grade A quality, free from pests, and stored in moisture-controlled conditions. Perfect for milling or livestock feed.'}
          </p>
        </div>

        {/* Key Features */}
        <div className="space-y-3 pt-1">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-700">
              <CheckCircle className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-slate-700">
              Pest-free certified
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-700">
              <Truck className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-slate-700">
              Delivery available within Nyeri
            </span>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-6 py-3.5 z-30 flex items-center gap-3">
        <button
          onClick={() => setShowOfferModal(true)}
          className="flex-1 border-2 border-[#134e36] text-[#134e36] hover:bg-emerald-50 py-3.5 rounded-2xl font-bold text-sm active:scale-95 transition-all text-center"
        >
          Make Offer
        </button>

        <button
          onClick={() => navigateTo('chat')}
          className="flex-1 bg-[#134e36] hover:bg-[#0f3e2b] text-white py-3.5 rounded-2xl font-bold text-sm shadow-lg shadow-emerald-950/20 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Contact Farmer</span>
        </button>
      </div>

      {/* Make Offer Modal */}
      {showOfferModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl animate-in slide-in-from-bottom-6">
            <h3 className="font-extrabold text-lg text-slate-900 mb-1">
              Make an Offer
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Farmer asking price is Ksh {produce.price}/kg
            </p>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                  OFFER PRICE (KSH/KG)
                </label>
                <input
                  type="number"
                  value={offerPrice}
                  onChange={(e) => setOfferPrice(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-bold text-slate-900 focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                  QUANTITY (KG)
                </label>
                <input
                  type="number"
                  value={offerQuantity}
                  onChange={(e) => setOfferQuantity(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-bold text-slate-900 focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="bg-emerald-50 rounded-xl p-3 flex justify-between text-xs font-bold text-emerald-900">
                <span>Total Offer Amount:</span>
                <span>Ksh {(Number(offerPrice) * Number(offerQuantity)).toLocaleString()}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowOfferModal(false)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-xl font-bold text-xs"
              >
                Cancel
              </button>
              <button
                onClick={handleSendOffer}
                className="flex-1 bg-[#134e36] text-white py-3 rounded-xl font-bold text-xs shadow-md"
              >
                {offerSent ? 'Sending...' : 'Submit Offer'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
