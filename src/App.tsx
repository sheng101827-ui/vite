import React, { useState } from 'react';

interface StatisticsData {
  ministerialCount: number;
  provincialCount: number;
  municipalCount: number;
  totalInvestment: number;
  constructionScale: number;
  investedFunds: number;
  socialCapital: number;
  actualInvestment: number;
  startRate: number;
  landIndicators: number;
  arableLandIndicators: number;
}

interface Project {
  id: number;
  code: string;
  name: string;
  expectedInvestment: number;
  totalScale: number;
  region: string;
  stage: string;
  status: string;
  warningStatus: string;
}

const App: React.FC = () => {
  const statistics: StatisticsData = {
    ministerialCount: 28,
    provincialCount: 156,
    municipalCount: 892,
    totalInvestment: 25800000000,
    constructionScale: 185000,
    investedFunds: 8900000000,
    socialCapital: 3500000000,
    actualInvestment: 7200000000,
    startRate: 72.5,
    landIndicators: 4580,
    arableLandIndicators: 6230
  };

  const initialProjects: Project[] = [
    { id: 1, code: 'XM20240001', name: '东区农业产业融合发展示范项目', expectedInvestment: 156000000, totalScale: 1250, region: '东区', stage: '竣工', status: '正常', warningStatus: '无' },
    { id: 2, code: 'XM20240002', name: '西区农田整治项目', expectedInvestment: 89000000, totalScale: 890, region: '西区', stage: '建设中', status: '正常', warningStatus: '无' },
    { id: 3, code: 'XM20240003', name: '南区生态修复工程', expectedInvestment: 230000000, totalScale: 2100, region: '南区', stage: '建设中', status: '正常', warningStatus: '黄牌' },
    { id: 4, code: 'XM20240004', name: '北区土地整治项目', expectedInvestment: 120000000, totalScale: 980, region: '北区', stage: '勘察设计', status: '暂停', warningStatus: '红牌' },
    { id: 5, code: 'XM20240005', name: '中区城乡一体化示范区项目', expectedInvestment: 350000000, totalScale: 3200, region: '中区', stage: '立项', status: '正常', warningStatus: '无' },
    { id: 6, code: 'XM20240006', name: '东北区高标准农田建设项目', expectedInvestment: 78000000, totalScale: 650, region: '东北区', stage: '建设中', status: '正常', warningStatus: '无' },
    { id: 7, code: 'XM20240007', name: '西南区土地复耕项目', expectedInvestment: 92000000, totalScale: 720, region: '西南区', stage: '竣工', status: '完成', warningStatus: '无' },
    { id: 8, code: 'XM20240008', name: '西北区生态农业发展项目', expectedInvestment: 165000000, totalScale: 1450, region: '西北区', stage: '建设中', status: '正常', warningStatus: '黄牌' },
  ];

  const [projects] = useState<Project[]>(initialProjects);
  const [searchName, setSearchName] = useState('');
  const [searchRegion, setSearchRegion] = useState('');
  const [searchStage, setSearchStage] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'edit' | 'detail' | 'delete'>('detail');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const pageSize = 5;

  const filteredProjects = projects.filter(project => {
    const matchName = project.name.includes(searchName);
    const matchRegion = !searchRegion || project.region === searchRegion;
    const matchStage = !searchStage || project.stage === searchStage;
    return matchName && matchRegion && matchStage;
  });

  const totalPages = Math.ceil(filteredProjects.length / pageSize);
  const paginatedProjects = filteredProjects.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const regions = ['东区', '西区', '南区', '北区', '中区', '东北区', '西南区', '西北区'];
  const stages = ['立项', '勘察设计', '建设中', '竣工'];

  const formatNumber = (num: number) => (num / 100000000).toFixed(2);
  const formatArea = (num: number) => num.toLocaleString();
  
  const handleReset = () => {
    setSearchName('');
    setSearchRegion('');
    setSearchStage('');
    setCurrentPage(1);
  };

  const openModal = (type: 'edit' | 'detail' | 'delete', project: Project) => {
    setModalType(type);
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case '正常': return 'bg-emerald-100 text-emerald-700';
      case '暂停': return 'bg-amber-100 text-amber-700';
      case '完成': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getWarningColor = (warning: string) => {
    switch (warning) {
      case '红牌': return 'bg-red-500 text-white';
      case '黄牌': return 'bg-amber-500 text-white';
      default: return 'bg-green-100 text-green-700';
    }
  };

  const getStageColor = (stage: string) => {
    switch (stage) {
      case '立项': return 'bg-sky-100 text-sky-700';
      case '勘察设计': return 'bg-teal-100 text-teal-700';
      case '建设中': return 'bg-orange-100 text-orange-700';
      case '竣工': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">项目备案管理</h1>
        <p className="text-slate-500 text-sm mt-1">查看和管理所有项目备案信息</p>
      </div>
      
      {/* Statistics Section */}
      <div className="bg-white rounded-xl shadow-sm mb-6">
        <div className="p-4 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-700">📊 统计情况</h2>
        </div>
        <div className="p-5">
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-slate-600 mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-blue-500 rounded-full"></span>
              按项目类型统计
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-sky-50 to-sky-100 rounded-xl p-5 text-center border border-sky-200">
                <div className="w-12 h-12 bg-sky-500 text-white rounded-xl flex items-center justify-center text-xl font-bold mx-auto mb-3">
                  {statistics.ministerialCount}
                </div>
                <p className="text-sm text-slate-600 font-medium">部级项目</p>
              </div>
              <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-5 text-center border border-emerald-200">
                <div className="w-12 h-12 bg-emerald-500 text-white rounded-xl flex items-center justify-center text-xl font-bold mx-auto mb-3">
                  {statistics.provincialCount}
                </div>
                <p className="text-sm text-slate-600 font-medium">省级项目</p>
              </div>
              <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-5 text-center border border-amber-200">
                <div className="w-12 h-12 bg-amber-500 text-white rounded-xl flex items-center justify-center text-xl font-bold mx-auto mb-3">
                  {statistics.municipalCount}
                </div>
                <p className="text-sm text-slate-600 font-medium">市级项目</p>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-slate-600 mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-emerald-500 rounded-full"></span>
              项目基本情况统计
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="text-xl font-bold text-slate-700">{formatNumber(statistics.totalInvestment)}</div>
                <p className="text-xs text-slate-500 mt-1">备案总投资（亿元）</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="text-xl font-bold text-slate-700">{formatArea(statistics.constructionScale)}</div>
                <p className="text-xs text-slate-500 mt-1">项目建设规模（亩）</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="text-xl font-bold text-slate-700">{formatNumber(statistics.investedFunds)}</div>
                <p className="text-xs text-slate-500 mt-1">已投入资金（亿元）</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="text-xl font-bold text-slate-700">{formatNumber(statistics.socialCapital)}</div>
                <p className="text-xs text-slate-500 mt-1">其中社会资本（亿元）</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="text-xl font-bold text-slate-700">{formatNumber(statistics.actualInvestment)}</div>
                <p className="text-xs text-slate-500 mt-1">实际投入资金（亿元）</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="text-xl font-bold text-slate-700">{statistics.startRate}%</div>
                <p className="text-xs text-slate-500 mt-1">项目开工率</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="text-xl font-bold text-slate-700">{formatArea(statistics.landIndicators)}</div>
                <p className="text-xs text-slate-500 mt-1">产生增减挂钩指标（亩）</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="text-xl font-bold text-slate-700">{formatArea(statistics.arableLandIndicators)}</div>
                <p className="text-xs text-slate-500 mt-1">补充耕地指标（亩）</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Query Section */}
      <div className="bg-white rounded-xl shadow-sm mb-6 p-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">项目名称</label>
            <input
              type="text"
              placeholder="请输入项目名称"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">所属区域</label>
            <select
              value={searchRegion}
              onChange={(e) => setSearchRegion(e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white"
            >
              <option value="">全部区域</option>
              {regions.map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">项目阶段</label>
            <select
              value={searchStage}
              onChange={(e) => setSearchStage(e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white"
            >
              <option value="">全部阶段</option>
              {stages.map(stage => (
                <option key={stage} value={stage}>{stage}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            查询
          </button>
          <button onClick={handleReset} className="px-5 py-2.5 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors text-sm font-medium flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            重置
          </button>
          <button className="px-5 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm font-medium flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            新建
          </button>
          <button className="px-5 py-2.5 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors text-sm font-medium flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            导出
          </button>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-700">📋 项目列表</h2>
          <span className="text-sm text-slate-500">共 {filteredProjects.length} 条记录</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-4 text-xs font-semibold text-slate-600 uppercase tracking-wider text-center">序号</th>
                <th className="px-4 py-4 text-xs font-semibold text-slate-600 uppercase tracking-wider text-left">项目编号</th>
                <th className="px-4 py-4 text-xs font-semibold text-slate-600 uppercase tracking-wider text-left">项目名称</th>
                <th className="px-4 py-4 text-xs font-semibold text-slate-600 uppercase tracking-wider text-right">预计总投资</th>
                <th className="px-4 py-4 text-xs font-semibold text-slate-600 uppercase tracking-wider text-right">整治总规模</th>
                <th className="px-4 py-4 text-xs font-semibold text-slate-600 uppercase tracking-wider text-center">所属区域</th>
                <th className="px-4 py-4 text-xs font-semibold text-slate-600 uppercase tracking-wider text-center">项目阶段</th>
                <th className="px-4 py-4 text-xs font-semibold text-slate-600 uppercase tracking-wider text-center">项目状态</th>
                <th className="px-4 py-4 text-xs font-semibold text-slate-600 uppercase tracking-wider text-center">预警状态</th>
                <th className="px-4 py-4 text-xs font-semibold text-slate-600 uppercase tracking-wider text-center">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedProjects.map((project, index) => (
                <tr key={project.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-4 text-sm text-slate-600 text-center">{(currentPage - 1) * pageSize + index + 1}</td>
                  <td className="px-4 py-4 text-sm text-slate-600 font-mono">{project.code}</td>
                  <td className="px-4 py-4 text-sm text-slate-800 font-medium max-w-xs truncate">{project.name}</td>
                  <td className="px-4 py-4 text-sm text-slate-600 text-right font-medium">{(project.expectedInvestment / 100000000).toFixed(2)}亿</td>
                  <td className="px-4 py-4 text-sm text-slate-600 text-right">{project.totalScale.toLocaleString()}亩</td>
                  <td className="px-4 py-4 text-sm text-slate-600 text-center">{project.region}</td>
                  <td className="px-4 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStageColor(project.stage)}`}>
                      {project.stage}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getWarningColor(project.warningStatus)}`}>
                      {project.warningStatus}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex gap-2 justify-center">
                      <button 
                        onClick={() => openModal('edit', project)} 
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium hover:underline"
                      >
                        编辑
                      </button>
                      <button 
                        onClick={() => openModal('detail', project)} 
                        className="text-slate-600 hover:text-slate-800 text-sm font-medium hover:underline"
                      >
                        详情
                      </button>
                      <button 
                        onClick={() => openModal('delete', project)} 
                        className="text-red-600 hover:text-red-800 text-sm font-medium hover:underline"
                      >
                        删除
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {paginatedProjects.length === 0 && (
                <tr>
                  <td colSpan={10} className="px-4 py-12 text-center text-slate-400">
                    <div className="flex flex-col items-center gap-2">
                      <svg className="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span>暂无数据</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        {filteredProjects.length > 0 && (
          <div className="flex flex-wrap items-center justify-between px-5 py-4 border-t border-slate-200 gap-4">
            <div className="text-sm text-slate-500">
              第 {currentPage} 页 / 共 {totalPages} 页
            </div>
            <div className="flex gap-1">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1.5 border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              >
                上一页
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-1.5 border rounded-lg text-sm transition-colors ${currentPage === page ? 'bg-blue-600 text-white border-blue-600' : 'border-slate-300 hover:bg-slate-50'}`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1.5 border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              >
                下一页
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-800">
                {modalType === 'edit' && '✏️ 编辑项目'}
                {modalType === 'detail' && '📋 项目详情'}
                {modalType === 'delete' && '⚠️ 确认删除'}
              </h3>
              <button 
                onClick={closeModal} 
                className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg p-1 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="px-6 py-5">
              {modalType === 'delete' ? (
                <div className="text-center py-4">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <p className="text-slate-600">
                    确定要删除项目 <span className="font-semibold text-slate-800">{selectedProject.name}</span> 吗？
                  </p>
                  <p className="text-sm text-slate-400 mt-1">此操作无法撤销</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 rounded-lg p-3">
                      <p className="text-xs text-slate-500 mb-1">项目编号</p>
                      <p className="text-sm font-medium font-mono">{selectedProject.code}</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-3">
                      <p className="text-xs text-slate-500 mb-1">所属区域</p>
                      <p className="text-sm font-medium">{selectedProject.region}</p>
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3">
                    <p className="text-xs text-slate-500 mb-1">项目名称</p>
                    <p className="text-sm font-medium">{selectedProject.name}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 rounded-lg p-3">
                      <p className="text-xs text-slate-500 mb-1">预计总投资</p>
                      <p className="text-sm font-medium">{(selectedProject.expectedInvestment / 100000000).toFixed(2)}亿元</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-3">
                      <p className="text-xs text-slate-500 mb-1">整治总规模</p>
                      <p className="text-sm font-medium">{selectedProject.totalScale.toLocaleString()}亩</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-slate-50 rounded-lg p-3">
                      <p className="text-xs text-slate-500 mb-1">项目阶段</p>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStageColor(selectedProject.stage)}`}>
                        {selectedProject.stage}
                      </span>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-3">
                      <p className="text-xs text-slate-500 mb-1">项目状态</p>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedProject.status)}`}>
                        {selectedProject.status}
                      </span>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-3">
                      <p className="text-xs text-slate-500 mb-1">预警状态</p>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getWarningColor(selectedProject.warningStatus)}`}>
                        {selectedProject.warningStatus}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3">
              <button
                onClick={closeModal}
                className="px-5 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors text-sm font-medium"
              >
                {modalType === 'delete' ? '取消' : '关闭'}
              </button>
              {modalType !== 'detail' && (
                <button 
                  className={`px-5 py-2 rounded-lg transition-colors text-sm font-medium ${modalType === 'delete' ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
                >
                  {modalType === 'delete' ? '确认删除' : '保存'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;