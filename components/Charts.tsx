import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { KeywordTrend } from '../types';

interface KeywordChartProps {
  data: KeywordTrend[];
}

export const TrendComparisonChart: React.FC<KeywordChartProps> = ({ data }) => {
  const chartData = data.map(item => ({
    name: item.keyword,
    '90 Days': item.metrics.growth90d,
    '30 Days': item.metrics.growth30d,
    '7 Days': item.metrics.growth7d,
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
    <BarChart
        data={chartData}
        margin={{
        top: 10,
        right: 10,
        left: -20,
        bottom: 0,
        }}
    >
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
        <XAxis 
        dataKey="name" 
        tick={{fontSize: 10, fill: '#94a3b8', fontWeight: 600}}
        axisLine={false}
        tickLine={false}
        interval={0} 
        tickFormatter={(val) => val.length > 10 ? `${val.substring(0,8)}...` : val}
        dy={10}
        />
        <YAxis 
            unit="%" 
            tick={{fontSize: 10, fill: '#94a3b8'}} 
            axisLine={false}
            tickLine={false}
        />
        <Tooltip 
            cursor={{fill: '#f8fafc'}}
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', fontSize: '12px', fontWeight: 500 }}
        />
        <Legend iconType="circle" wrapperStyle={{paddingTop: '20px', fontSize: '12px'}}/>
        <Bar dataKey="90 Days" fill="#cbd5e1" radius={[4, 4, 0, 0]} barSize={12} />
        <Bar dataKey="30 Days" fill="#818cf8" radius={[4, 4, 0, 0]} barSize={12} />
        <Bar dataKey="7 Days" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={12} />
    </BarChart>
    </ResponsiveContainer>
  );
};