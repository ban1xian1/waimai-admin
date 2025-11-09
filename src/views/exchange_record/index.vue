<template>
	<div>
		<el-card class="!border-none mb-4" shadow="never">
			<el-form class="mb-[-16px]" :model="queryParams" inline>
				<el-form-item label="用户信息" prop="user_id">
					<el-input class="w-[200px]" v-model="queryParams.user_info" clearable placeholder="账号/邀请码" />
				</el-form-item>
				<el-form-item label="订单编号" prop="sn">
					<el-input class="w-[280px]" v-model="queryParams.sn" clearable placeholder="请输入订单编号" />
				</el-form-item>
				<el-form-item label="投资类型" prop="type">
					<el-select class="w-[280px]" v-model="queryParams.type" clearable placeholder="请选择投资类型">
						<el-option label="全部" value=""></el-option>
						<el-option v-for="(item, index) in dictData.item_type" :key="index" :label="item.name"
							:value="item.value" />
					</el-select>
				</el-form-item>
				<el-form-item label="状态" prop="status">
					<el-select class="w-[280px]" v-model="queryParams.status" clearable placeholder="请选择状态">
						<el-option label="全部" value=""></el-option>
						<el-option v-for="(item, index) in dictData.item_record_status" :key="index" :label="item.name"
							:value="item.value" />
					</el-select>
				</el-form-item>
				<el-form-item label="投资时间" prop="create_time">
					<daterange-picker v-model:startTime="queryParams.start_time_create"
						v-model:endTime="queryParams.end_time_create" />
				</el-form-item>
				<el-form-item label="到期时间" prop="end_time">
					<daterange-picker v-model:startTime="queryParams.start_time_end"
						v-model:endTime="queryParams.end_time_end" />
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="resetPage">查询</el-button>
					<el-button @click="resetParams">重置</el-button>
				</el-form-item>
			</el-form>
		</el-card>
		<el-card class="!border-none" v-loading="pager.loading" shadow="never">
			<el-button v-perms="['item.item_record/delete']" :disabled="!selectData.length"
				@click="handleDelete(selectData)">
				删除
			</el-button>
			<div class="mt-4">
				<el-table :data="pager.lists" @selection-change="handleSelectionChange">
					<el-table-column type="selection" width="55" />
					<el-table-column label="用户">
						<template #default="{ row }">
							<div>账号：{{row.account}}</div>
							<div>邀请码：{{row.u_sn}}</div>
						</template>
					</el-table-column>
					<el-table-column label="用户层级" show-tooltip-when-overflow>
						<template #default="{ row }">
							<div>上级：{{row.team_top.prev_account}}</div>
							<div>一代：{{row.team_top.top_account}}</div>
							<div>代数：{{row.team_top.level}}</div>
						</template>
					</el-table-column>
					<el-table-column label="项目" show-tooltip-when-overflow>
						<template #default="{ row }">
							<div>{{row.item_title}}</div>
							<div class="flex"><dict-value :options="dictData.item_type" :value="row.type" /></div>
						</template>
					</el-table-column>
					<el-table-column label="订单编号" show-tooltip-when-overflow>
						<template #default="{ row }">
							<div>订单：{{row.sn}}</div>
							<div>合同：{{row.contract_no}}</div>
						</template>
					</el-table-column>
					<el-table-column label="订单详情" show-tooltip-when-overflow>
						<template #default="{ row }">
							<div>金额：{{row.money}}</div>
							<div>
								利率：{{row.rate}}%
							</div>
							<div class="flex">
								周期：{{row.cycle}}
								<dict-value :options="dictData.item_time_type" :value="row.type_time" />
							</div>
							<div>总期数：{{row.total_num}}/{{row.wait_num}}</div>
							<div>总收益：{{row.total_income}}</div>
						</template>
					</el-table-column>
					<el-table-column label="状态" prop="status">
						<template #default="{ row }">
							<dict-value :options="dictData.item_record_status" :value="row.status" />
						</template>
					</el-table-column>
					<el-table-column label="时间" prop="create_time">
						<template #default="{ row }">
							<div>
								投资：<span>{{ row.create_time ? timeFormat(row.create_time, 'yyyy-mm-dd hh:MM:ss') : '' }}</span>
							</div>
							<div>
								到期：<span>{{ row.end_time ? timeFormat(row.end_time, 'yyyy-mm-dd hh:MM:ss') : '' }}</span>
							</div>
						</template>
					</el-table-column>
					<el-table-column label="操作" width="120" fixed="right">
						<template #default="{ row }">
							<el-button v-perms="['item.item_record/delete']" type="danger" link
								@click="handleDelete(row.id)">
								删除
							</el-button>
						</template>
					</el-table-column>
				</el-table>
			</div>
			<div class="flex mt-4 justify-end">
				<pagination v-model="pager" @change="getLists" />
			</div>
		</el-card>
	</div>
</template>

<script lang="ts" setup name="itemRecordLists">
	import { usePaging } from '@/hooks/usePaging'
	import { useDictData } from '@/hooks/useDictOptions'
	import { apiItemRecordLists, apiItemRecordDelete } from '@/api/item_record'
	import { timeFormat } from '@/utils/util'
	import feedback from '@/utils/feedback'

	// 查询条件
	const queryParams = reactive({
		sn: '',
		item_title: '',
		contract_no: '',
		user_info: '',
		type: '',
		status: '',
		start_time_create: '',
		end_time_create: '',
		start_time_end: '',
		end_time_end: ''
	})

	// 选中数据
	const selectData = ref<any[]>([])

	// 表格选择后回调事件
	const handleSelectionChange = (val : any[]) => {
		selectData.value = val.map(({ id }) => id)
	}

	// 获取字典数据
	const { dictData } = useDictData('item_type,item_record_status,item_time_type')

	// 分页相关
	const { pager, getLists, resetParams, resetPage } = usePaging({
		fetchFun: apiItemRecordLists,
		params: queryParams
	})

	// 删除
	const handleDelete = async (id : number | any[]) => {
		await feedback.confirm('确定要删除？')
		await apiItemRecordDelete({ id })
		getLists()
	}

	getLists()
</script>