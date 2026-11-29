import React, { useContext, useEffect, useState } from 'react';
import { UserContext } from '../../context/userContext';
import DashboardLayout from '../../components/layouts/DashboardLayout';
import { useNavigate, useLocation } from 'react-router-dom';
import moment from "moment";
import InfoCard from '../../components/cards/InfoCard';
import { addThousandsSeparator } from '../../utils/helper';
import { LuArrowRight } from 'react-icons/lu';
import TaskListTable from '../../components/TaskListTable';
import CustomPieChart from '../../components/Charts/CustomPieChart';
import CustomBarChart from '../../components/Charts/CustomBarChart';
import { getDashboardData } from '../../utils/taskStore';

const COLORS = ["#8D51FF", "#00B8DB", "#7BCE00"];

const Dashboard = () => {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [dashboardData, setDashboardData] = useState(null);
  const [pieChartData, setPieChartData] = useState([]);
  const [barChartData, setBarChartData] = useState([]);

  const prepareChartData = (data) => {
    const dist = data?.charts?.taskDistribution || {};
    const prio = data?.charts?.taskPriorityLevels || {};
    setPieChartData([
      { status: "Pending",     count: dist.Pending    || 0 },
      { status: "In Progress", count: dist.InProgress || 0 },
      { status: "Completed",   count: dist.Completed  || 0 },
    ]);
    setBarChartData([
      { priority: "Low",    count: prio.Low    || 0 },
      { priority: "Medium", count: prio.Medium || 0 },
      { priority: "High",   count: prio.High   || 0 },
    ]);
  };

  useEffect(() => {
    if (!user) return;
    getDashboardData().then((data) => {
      setDashboardData(data);
      prepareChartData(data);
    });
  }, [user, location.key]);

  return (
    <DashboardLayout activeMenu="Dashboard">
      <div className="card my-5">
        <h2 className="text-xl md:text-2xl">Good Morning! {user?.name}</h2>
        <p className="text-xs md:text-[13px] text-gray-400 mt-1.5">
          {moment().format("dddd Do MMM YYYY")}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mt-5">
          <InfoCard label="Total Tasks"    value={addThousandsSeparator(dashboardData?.charts?.taskDistribution?.All       || 0)} color="bg-primary"     />
          <InfoCard label="Pending"        value={addThousandsSeparator(dashboardData?.charts?.taskDistribution?.Pending   || 0)} color="bg-violet-500"  />
          <InfoCard label="In Progress"    value={addThousandsSeparator(dashboardData?.charts?.taskDistribution?.InProgress|| 0)} color="bg-cyan-500"    />
          <InfoCard label="Completed"      value={addThousandsSeparator(dashboardData?.charts?.taskDistribution?.Completed || 0)} color="bg-lime-500"    />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4 md:my-6">
        <div className="card">
          <h5 className="font-medium">Task Distribution</h5>
          <CustomPieChart data={pieChartData} colors={COLORS} />
        </div>
        <div className="card">
          <h5 className="font-medium">Task Priority Levels</h5>
          <CustomBarChart data={barChartData} />
        </div>
        <div className="md:col-span-2 card">
          <div className="flex items-center justify-between">
            <h5 className="text-lg">Recent Tasks</h5>
            <button className="card-btn" onClick={() => navigate('/tasks')}>
              See All <LuArrowRight className="text-base" />
            </button>
          </div>
          <TaskListTable tableData={dashboardData?.recentTasks || []} />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
