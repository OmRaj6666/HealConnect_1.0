import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Heart, Droplets, Thermometer, Home, Activity, Wifi, WifiOff, Wind } from "lucide-react";

const ApexCharts = dynamic(() => import("react-apexcharts"), { ssr: false });

const VITALS_API_URL = "/api/vitals";

export default function LightHealthDashboard() {

  const [vitals, setVitals] = useState({
    bpm: 0,
    spo2: 0,
    bodyTemp: 0,
    roomTemp: 0,
    humidity: 0,
    isConnected: false
  });

  const [ecgData, setECGData] = useState([]);

  const [patient, setPatient] = useState({
    name: "",
    age: "",
    gender: "",
    bloodGroup: "",
    phone: "",
    address: ""
  });

  useEffect(() => {

    const fetchData = async () => {

      try {

        const response = await fetch(VITALS_API_URL);
        if (!response.ok) {
          throw new Error("Failed to fetch vitals");
        }
        const data = await response.json();

        setVitals({
          bpm: data.V0 || 0,
          spo2: data.V1 || 0,
          bodyTemp: data.V2 || 0,
          roomTemp: data.V3 || 0,
          humidity: data.V4 || 0,
          isConnected: true
        });

        updateECG(data.V0);

      } catch (err) {

        setVitals(prev => ({ ...prev, isConnected: false }));

      }

    };

    const interval = setInterval(fetchData, 2000);

    return () => clearInterval(interval);

  }, []);

  const updateECG = (bpm) => {

    if (bpm > 0) {

      setECGData(prev => {

        const newData = [...prev, { x: Date.now(), y: Math.floor(Math.random() * 800 - 400) }];

        return newData.slice(-45);

      });

    }

  };

  return (

    <div className="min-h-screen bg-slate-50 text-slate-900 p-4 md:p-8 font-sans">

      {/* HEADER */}

      <header className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center mb-10 bg-white p-5 rounded-2xl shadow-sm border border-slate-200">

        <div>
          <h1 className="text-2xl font-extrabold text-blue-600 tracking-tight">
            HealConnect <span className="text-slate-400 font-light">Monitor</span>
          </h1>
          <p className="text-slate-500 text-sm font-medium">Patient ID: #23BHI-114</p>
        </div>

        <div className="flex items-center gap-4">

          <button
            onClick={() => window.print()}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold"
          >
            Print Report
          </button>

          <div className={`flex items-center gap-3 px-5 py-2 rounded-xl text-xs font-bold tracking-wide ${
            vitals.isConnected
              ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
              : "bg-rose-50 text-rose-600 border border-rose-100"
          }`}>

            {vitals.isConnected ? <Wifi size={18}/> : <WifiOff size={18}/>}

            {vitals.isConnected ? "SENSOR CONNECTED" : "CONNECTION OFFLINE"}

          </div>

        </div>

      </header>


      {/* PATIENT DATA ENTRY */}

      <div className="max-w-7xl mx-auto bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8">

        <h2 className="text-lg font-bold text-slate-700 mb-4">
          Patient Information
        </h2>

        <div className="grid md:grid-cols-3 gap-4">

          <input
            className="inputField"
            placeholder="Patient Name"
            value={patient.name}
            onChange={(e)=>setPatient({...patient,name:e.target.value})}
          />

          <input
            className="inputField"
            type="number"
            placeholder="Age"
            value={patient.age}
            onChange={(e)=>setPatient({...patient,age:e.target.value})}
          />

          <select
            className="inputField"
            value={patient.gender}
            onChange={(e)=>setPatient({...patient,gender:e.target.value})}
          >
            <option value="">Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <input
            className="inputField"
            placeholder="Blood Group"
            value={patient.bloodGroup}
            onChange={(e)=>setPatient({...patient,bloodGroup:e.target.value})}
          />

          <input
            className="inputField"
            placeholder="Phone"
            value={patient.phone}
            onChange={(e)=>setPatient({...patient,phone:e.target.value})}
          />

          <input
            className="inputField"
            placeholder="Address"
            value={patient.address}
            onChange={(e)=>setPatient({...patient,address:e.target.value})}
          />

        </div>

      </div>


      {/* PATIENT PROFILE */}

      <div className="max-w-7xl mx-auto bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8">

        <h3 className="font-bold text-slate-700 mb-4">
          Patient Profile
        </h3>

        <div className="grid md:grid-cols-4 gap-4">

          <ProfileItem label="Name" value={patient.name}/>
          <ProfileItem label="Age" value={patient.age}/>
          <ProfileItem label="Gender" value={patient.gender}/>
          <ProfileItem label="Blood Group" value={patient.bloodGroup}/>
          <ProfileItem label="Phone" value={patient.phone}/>
          <ProfileItem label="Address" value={patient.address}/>

        </div>

      </div>


      {/* MAIN DASHBOARD */}

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* ECG GRAPH */}

        <div className="lg:col-span-3 bg-white p-6 rounded-[2rem] shadow-sm border border-slate-200">

          <div className="flex justify-between items-center mb-6">

            <h3 className="flex items-center gap-2 font-bold text-slate-700">
              <Activity className="text-blue-500" size={20}/>
              Live Cardiac Waveform
            </h3>

            <span className="text-xs text-slate-400 font-bold">
              Real-time
            </span>

          </div>

          <ApexCharts
            options={{
              chart:{ animations:{ enabled:true }},
              stroke:{ curve:'smooth', width:3, colors:['#3b82f6']},
              grid:{ borderColor:'#f1f5f9'},
              xaxis:{ type:'datetime', labels:{ show:false}},
              yaxis:{ min:-500, max:500 }
            }}
            series={[{ name:"ECG", data:ecgData }]}
            type="line"
            height={320}
          />

        </div>


        {/* VITALS */}

        <div className="flex flex-col gap-5">

          <VitalCard
            icon={<Heart className="text-rose-500"/>}
            label="Heart Rate"
            value={vitals.bpm}
            unit="BPM"
          />

          <VitalCard
            icon={<Droplets className="text-blue-500"/>}
            label="Oxygen"
            value={vitals.spo2}
            unit="%"
          />

          <VitalCard
            icon={<Thermometer className="text-amber-500"/>}
            label="Body Temp"
            value={vitals.bodyTemp}
            unit="°C"
          />

        </div>


        {/* ROOM DATA */}

        <div className="lg:col-span-4 grid grid-cols-1 md:grid-cols-2 gap-6">

          <EnvCard
            icon={<Home size={28}/>}
            label="Room Temp"
            value={vitals.roomTemp}
            unit="°C"
          />

          <EnvCard
            icon={<Wind size={28}/>}
            label="Humidity"
            value={vitals.humidity}
            unit="%"
          />

        </div>

      </main>

    </div>

  );

}


function VitalCard({icon,label,value,unit}){

  return(

    <div className="bg-white p-6 rounded-3xl border shadow-sm flex flex-col justify-between h-40">

      <div className="flex justify-between items-center">

        <div className="p-2 rounded-xl bg-slate-50">{icon}</div>

      </div>

      <div>

        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.1em]">
          {label}
        </p>

        <div className="flex items-baseline gap-1">

          <h2 className="text-4xl font-black text-slate-800">
            {value}
          </h2>

          <span className="text-sm font-bold text-slate-400">
            {unit}
          </span>

        </div>

      </div>

    </div>

  )

}


function ProfileItem({label,value}){

  return(

    <div className="bg-slate-50 p-4 rounded-xl">

      <p className="text-xs text-slate-400">{label}</p>

      <p className="font-semibold text-slate-700">
        {value || "-"}
      </p>

    </div>

  )

}


function EnvCard({icon,label,value,unit}){

  return(

    <div className="bg-white p-6 rounded-2xl flex items-center gap-6 shadow-sm border border-slate-200">

      <div className="p-4 bg-indigo-50 text-indigo-500 rounded-2xl">
        {icon}
      </div>

      <div>

        <p className="text-slate-400 text-xs font-bold uppercase">
          {label}
        </p>

        <h4 className="text-2xl font-black text-slate-800">
          {value}
          <span className="text-slate-300 font-medium">
            {unit}
          </span>
        </h4>

      </div>

    </div>

  )

}