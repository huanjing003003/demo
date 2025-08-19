<template>
  <div class="dashboard p-6 bg-gray-50 min-h-full">
    <!-- 统计卡片 -->
    <el-row :gutter="20" class="mb-6">
      <el-col :span="6" v-for="card in statsCards" :key="card.title">
        <el-card class="stats-card">
          <div class="flex items-center justify-between">
            <div>
              <div class="text-gray-600 text-sm mb-1">{{ card.title }}</div>
              <div class="text-2xl font-bold" :class="card.color">
                {{ card.value }}
              </div>
              <div class="text-xs text-gray-500 mt-1">
                <span :class="card.trend.type === 'up' ? 'text-green-600' : 'text-red-600'">
                  {{ card.trend.type === 'up' ? '↗' : '↘' }} {{ card.trend.value }}
                </span>
                较昨日
              </div>
            </div>
            <div :class="card.iconBg" class="w-12 h-12 rounded-full flex items-center justify-center">
              <el-icon :size="24" :color="card.iconColor">
                <component :is="card.icon" />
              </el-icon>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <!-- 图表区域 -->
    <el-row :gutter="20" class="mb-6">
      <!-- 访问量趋势 -->
      <el-col :span="16">
        <el-card>
          <template #header>
            <div class="flex justify-between items-center">
              <span class="font-semibold">访问量趋势</span>
              <el-button-group>
                <el-button size="small" :type="chartTimeRange === '7d' ? 'primary' : 'default'" @click="chartTimeRange = '7d'">7天</el-button>
                <el-button size="small" :type="chartTimeRange === '30d' ? 'primary' : 'default'" @click="chartTimeRange = '30d'">30天</el-button>
                <el-button size="small" :type="chartTimeRange === '90d' ? 'primary' : 'default'" @click="chartTimeRange = '90d'">90天</el-button>
              </el-button-group>
            </div>
          </template>
          <div class="chart-container" style="height: 300px; display: flex; align-items: center; justify-content: center;">
            <div class="text-gray-500">图表区域（可集成 ECharts 或 Chart.js）</div>
          </div>
        </el-card>
      </el-col>
      
      <!-- 用户分析 -->
      <el-col :span="8">
        <el-card>
          <template #header>
            <span class="font-semibold">用户分析</span>
          </template>
          <div class="user-analysis">
            <div class="mb-4">
              <div class="flex justify-between items-center mb-2">
                <span class="text-sm text-gray-600">新用户</span>
                <span class="font-medium">68%</span>
              </div>
              <el-progress :percentage="68" :stroke-width="8" />
            </div>
            <div class="mb-4">
              <div class="flex justify-between items-center mb-2">
                <span class="text-sm text-gray-600">老用户</span>
                <span class="font-medium">32%</span>
              </div>
              <el-progress :percentage="32" :stroke-width="8" color="#67C23A" />
            </div>
            <div class="mb-4">
              <div class="flex justify-between items-center mb-2">
                <span class="text-sm text-gray-600">活跃用户</span>
                <span class="font-medium">85%</span>
              </div>
              <el-progress :percentage="85" :stroke-width="8" color="#E6A23C" />
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <!-- 最近活动 -->
    <el-row :gutter="20">
      <el-col :span="12">
        <el-card>
          <template #header>
            <span class="font-semibold">最近活动</span>
          </template>
          <el-timeline>
            <el-timeline-item
              v-for="activity in recentActivities"
              :key="activity.id"
              :timestamp="activity.timestamp"
              :color="activity.color"
            >
              <div class="flex items-start">
                <el-avatar :size="32" class="mr-3">
                  <el-icon><User /></el-icon>
                </el-avatar>
                <div>
                  <div class="font-medium">{{ activity.user }}</div>
                  <div class="text-sm text-gray-600">{{ activity.action }}</div>
                </div>
              </div>
            </el-timeline-item>
          </el-timeline>
        </el-card>
      </el-col>
      
      <!-- 快速操作 -->
      <el-col :span="12">
        <el-card>
          <template #header>
            <span class="font-semibold">快速操作</span>
          </template>
          <div class="grid grid-cols-2 gap-4">
            <div
              v-for="action in quickActions"
              :key="action.title"
              class="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
              @click="handleQuickAction(action.action)"
            >
              <div class="flex items-center mb-2">
                <el-icon :size="20" :color="action.iconColor" class="mr-2">
                  <component :is="action.icon" />
                </el-icon>
                <span class="font-medium">{{ action.title }}</span>
              </div>
              <div class="text-sm text-gray-600">{{ action.description }}</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

// 响应式数据
const chartTimeRange = ref('7d')

// 统计卡片数据
const statsCards = reactive([
  {
    title: '总访问量',
    value: '12,345',
    color: 'text-blue-600',
    icon: 'View',
    iconColor: '#3B82F6',
    iconBg: 'bg-blue-100',
    trend: { type: 'up', value: '+12%' }
  },
  {
    title: '用户数量',
    value: '1,234',
    color: 'text-green-600',
    icon: 'User',
    iconColor: '#10B981',
    iconBg: 'bg-green-100',
    trend: { type: 'up', value: '+8%' }
  },
  {
    title: '订单数量',
    value: '456',
    color: 'text-yellow-600',
    icon: 'ShoppingCart',
    iconColor: '#F59E0B',
    iconBg: 'bg-yellow-100',
    trend: { type: 'down', value: '-3%' }
  },
  {
    title: '收入',
    value: '¥89,012',
    color: 'text-purple-600',
    icon: 'Money',
    iconColor: '#8B5CF6',
    iconBg: 'bg-purple-100',
    trend: { type: 'up', value: '+15%' }
  }
])

// 最近活动数据
const recentActivities = reactive([
  {
    id: 1,
    user: '张三',
    action: '创建了新的项目',
    timestamp: '2024-01-20 10:30',
    color: '#409EFF'
  },
  {
    id: 2,
    user: '李四',
    action: '更新了用户信息',
    timestamp: '2024-01-20 09:45',
    color: '#67C23A'
  },
  {
    id: 3,
    user: '王五',
    action: '完成了订单支付',
    timestamp: '2024-01-20 09:15',
    color: '#E6A23C'
  },
  {
    id: 4,
    user: '赵六',
    action: '注册了新账户',
    timestamp: '2024-01-20 08:30',
    color: '#F56C6C'
  }
])

// 快速操作数据
const quickActions = reactive([
  {
    title: '添加用户',
    description: '快速添加新用户',
    icon: 'UserFilled',
    iconColor: '#409EFF',
    action: 'addUser'
  },
  {
    title: '创建订单',
    description: '创建新的订单',
    icon: 'Plus',
    iconColor: '#67C23A',
    action: 'createOrder'
  },
  {
    title: '数据导出',
    description: '导出统计数据',
    icon: 'Download',
    iconColor: '#E6A23C',
    action: 'exportData'
  },
  {
    title: '系统设置',
    description: '配置系统参数',
    icon: 'Setting',
    iconColor: '#909399',
    action: 'settings'
  }
])

// 快速操作处理
const handleQuickAction = (action: string) => {
  switch (action) {
    case 'addUser':
      ElMessage.info('跳转到添加用户页面')
      break
    case 'createOrder':
      ElMessage.info('跳转到创建订单页面')
      break
    case 'exportData':
      ElMessage.info('开始导出数据...')
      break
    case 'settings':
      ElMessage.info('跳转到系统设置页面')
      break
    default:
      ElMessage.info('功能开发中...')
  }
}
</script>

<style scoped>
.dashboard {
  width: 100%;
  height: 100%;
  overflow-y: auto;
}

.stats-card {
  height: 120px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  border: none;
}

.chart-container {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  border-radius: 8px;
}

.user-analysis {
  height: 268px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
</style>