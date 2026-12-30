'use client';

import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);

export default function DashboardPage() {
  const [graph01, setGraph01] = useState<any[]>([]);
  const [graph02, setGraph02] = useState<any[]>([]);
  const [graph03, setGraph03] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/graph01')
      .then((res) => res.json())
      .then((data) => setGraph01(Array.isArray(data) ? data : []));

    fetch('/api/graph02')
      .then((res) => res.json())
      .then((data) => setGraph02(Array.isArray(data) ? data : []));

    fetch('/api/graph03')
      .then((res) => res.json())
      .then((data) => setGraph03(Array.isArray(data) ? data : []));
  }, []);

  const chart01Data = {
    labels: graph01.map((item) => item.distributor),
    datasets: [
      {
        label: 'รายได้เปิดตัวรวม (Opening Gross)',
        data: graph01.map((item) => Number(item.total_opening)),
        backgroundColor: 'rgba(54, 162, 235, 0.7)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
      },
    ],
  };

  const chart02Data = {
    labels: graph02.map((item) => item.release_year).reverse(),
    datasets: [
      {
        label: 'จำนวนภาพยนตร์ (เรื่อง)',
        data: graph02.map((item) => Number(item.movie_count)).reverse(),
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.3)',
        tension: 0.3,
      },
    ],
  };

  const chart03Data = {
    labels: graph03.map((item) => item.distributor),
    datasets: [
      {
        label: 'ค่าเฉลี่ยรายได้รวม (Avg Total Gross)',
        data: graph03.map((item) => Number(item.avg_total_gross)),
        backgroundColor: 'rgba(75, 192, 192, 0.7)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 text-gray-800">
      <h1 className="text-3xl font-bold mb-8 text-center">Dashboard w05: Top Opening Movies</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">1. รายได้เปิดตัวรวม 10 อันดับแรก (แยกตามค่าย)</h2>
          <Bar data={chart01Data} />
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">2. จำนวนภาพยนตร์ที่เข้าฉาย 10 ปีย้อนหลัง</h2>
          <Line data={chart02Data} />
        </div>

        <div className="bg-white p-6 rounded-xl shadow md:col-span-2">
          <h2 className="text-xl font-semibold mb-4">3. ค่าเฉลี่ยรายได้รวม 10 อันดับแรก (แยกตามค่าย)</h2>
          <Bar data={chart03Data} />
        </div>
      </div>
    </div>
  );
}