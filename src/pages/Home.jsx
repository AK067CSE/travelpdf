import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, FileText, ArrowRight, Plane, Car, Camera } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-700 via-purple-800 to-blue-900">
      <div className="bg-white/95 backdrop-blur-sm shadow-2xl rounded-2xl p-12 text-center max-w-2xl w-full mx-4 border border-white/20">
        <div className="mb-8">
          <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <MapPin className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-4 bg-black bg-clip-text text-transparent pb-2">
            Vigovia Itinerary Builder
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed max-w-md mx-auto">
            Plan and generate a beautiful trip itinerary PDF with ease.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="flex flex-col items-center p-4 rounded-xl bg-white">
            <div className="w-12 h-12 bg-gradient-to-r from-indigo-800 to-indigo-600 rounded-lg flex items-center justify-center mb-3">
              <Plane className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">Flights</h3>
            <p className="text-sm text-gray-600 text-center">Manage flight details and schedules</p>
          </div>

          <div className="flex flex-col items-center p-4 rounded-xl bg-white">
            <div className="w-12 h-12 bg-gradient-to-r from-green-800 to-green-600 rounded-lg flex items-center justify-center mb-3">
              <Camera className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">Activities</h3>
            <p className="text-sm text-gray-600 text-center">Plan exciting activities and experiences</p>
          </div>

          <div className="flex flex-col items-center p-4 rounded-xl bg-white border border-green-100">
            <div className="w-12 h-12 bg-gradient-to-r from-violet-800 to-violet-600 rounded-lg flex items-center justify-center mb-3">
              <Car className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">Transfers</h3>
            <p className="text-sm text-gray-600 text-center">Organize transportation between locations</p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="space-y-4">
          <Link to="/itinerary">
            <button className="group bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-3 mx-auto">
              <Calendar className="w-5 h-5" />
              Start Building
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </Link>
          
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <FileText className="w-4 h-4" />
            <span>Generate professional PDF itineraries</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;