"use client";

import Image from "next/image";
import { useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

export default function TurfDetailPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Gallery Section */}
      <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 h-[400px] relative rounded-xl overflow-hidden shadow-lg border border-white/10">
          <Image src="/turf2.png" alt="Main Turf View" fill className="object-cover" />
        </div>
        <div className="flex flex-col gap-4">
          <div className="h-[192px] relative rounded-xl overflow-hidden shadow-lg border border-white/10">
            <Image src="/turf1.png" alt="Turf Angle 2" fill className="object-cover" />
          </div>
          <div className="h-[192px] relative rounded-xl overflow-hidden shadow-lg border border-white/10">
            <Image src="/turf3.png" alt="Turf Angle 3" fill className="object-cover" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold mb-2">Kickoff Arena</h1>
          <p className="text-zinc-400 text-lg mb-6">Peelamedu, Coimbatore</p>
          
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">About the Venue</h2>
            <p className="text-zinc-300 leading-relaxed">
              Premium 5v5 and 7v7 artificial grass football turf located in the heart of Coimbatore. 
              Equipped with LED floodlights and proper safety nets.
            </p>
          </div>
          
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Amenities</h2>
            <div className="flex flex-wrap gap-3">
              {['Parking', 'Washroom', 'Drinking Water', 'Sitting Area'].map(amenity => (
                <span key={amenity} className="px-4 py-2 bg-zinc-900 rounded-full text-sm text-zinc-300 border border-zinc-800">
                  {amenity}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Booking Card */}
        <div className="border border-zinc-800 rounded-2xl p-6 bg-zinc-950 h-fit sticky top-24">
          <h3 className="text-xl font-bold mb-4">Book a Slot</h3>
          <div className="flex justify-between items-end mb-6 pb-6 border-b border-zinc-800">
            <div>
              <p className="text-sm text-zinc-400">Price per hour</p>
              <p className="text-3xl font-bold text-emerald-400">₹1,200</p>
            </div>
          </div>
          
          {/* Calendar Widget */}
          <div className="bg-black/50 border border-white/10 rounded-xl mb-6 p-4 flex justify-center custom-calendar overflow-hidden">
            <DayPicker 
              mode="single"
              selected={date}
              onSelect={setDate}
              className="text-white scale-90 sm:scale-100 origin-center"
              classNames={{
                day_selected: "bg-emerald-500 text-black hover:bg-emerald-400",
                day_today: "text-emerald-400 font-bold"
              }}
            />
          </div>
          
          <button className="w-full bg-emerald-500 text-black py-3 rounded-full font-bold text-lg hover:bg-emerald-400 transition-colors">
            Proceed to Book
          </button>
        </div>
      </div>
    </div>
  );
}
