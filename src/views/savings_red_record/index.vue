<template>
	<div>
		<el-card class="!border-none mb-4" shadow="never">
			<el-form class="mb-[-16px]" :model="queryParams" inline>
				<el-form-item label="用户信息" prop="user_id">
					<el-input class="w-[280px]" v-model="queryParams.user_info" clearable placeholder="账号/邀请码" />
				</el-form-item>
				<el-form-item label="订单编号" prop="sn">
					<el-input class="w-[280px]" v-model="queryParams.sn" clearable placeholder="请输入订单编号" />
				</el-form-item>
				<el-form-item label="创建时间" prop="create_time">
					<daterange-picker v-model:startTime="queryParams.start_time"
						v-model:endTime="queryParams.end_time" />
				</el-form-item>

				<el-form-item>
					<el-button type="primary" @click="resetPage">查询</el-button>
					<el-button @click="resetParams">重置</el-button>
				</el-form-item>
			</el-form>
		</el-card>
		<el-card class="!border-none" v-loading="pager.loading" shadow="never">
			<el-button v-perms="['user.savings_red_record/delete']" :disabled="!selectData.length"
				@click="handleDelete(selectData)">
				删除
			</el-button>
			<div class="mt-4">
				<el-table :data="pager.lists" @selection-change="handleSelectionChange" :row-class-name="tableRowClassName" >
					<el-table-column type="selection" width="55" />
					<el-table-column label="用户" show-overflow-tooltip>
						<template #default="{ row }">
							<div>账号：{{row.account}}</div>
							<div>邀请码：{{row.u_sn}}</div>
							<div>用户名：{{row.card_name ? row.card_name : '未认证'}}</div>
						</template>
					</el-table-column>
					<el-table-column label="订单编号" prop="sn" show-overflow-tooltip />
					<el-table-column label="金额" prop="amount" show-overflow-tooltip />
					<el-table-column label="创建时间" prop="create_time">
						<template #default="{ row }">
							<span>{{ row.create_time ? timeFormat(row.create_time, 'yyyy-mm-dd hh:MM:ss') : '' }}</span>
						</template>
					</el-table-column>
					<el-table-column label="操作" width="120" fixed="right">
						<template #default="{ row }">
							<el-button v-perms="['user.savings_red_record/delete']" type="danger" link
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

<script lang="ts" setup name="savingsRedRecordLists">
	import { usePaging } from '@/hooks/usePaging'
	import { useDictData } from '@/hooks/useDictOptions'
	import { apiSavingsRedRecordLists, apiSavingsRedRecordDelete } from '@/api/savings_red_record'
	import { timeFormat } from '@/utils/util'
	import feedback from '@/utils/feedback'

	// 查询条件
	const queryParams = reactive({
		sn: '',
		user_info: '',
		create_time: '',
		start_time: '',
		end_time: ''
	})

	// 选中数据
	const selectData = ref<any[]>([])

	// 表格选择后回调事件
	const handleSelectionChange = (val : any[]) => {
		selectData.value = val.map(({ id }) => id)
	}

	// 获取字典数据
	const { dictData } = useDictData('')

	// 分页相关
	const { pager, getLists, resetParams, resetPage } = usePaging({
		fetchFun: apiSavingsRedRecordLists,
		params: queryParams
	})
	
	// 删除
	const handleDelete = async (id : number | any[]) => {
		await feedback.confirm('确定要删除？')
		await apiSavingsRedRecordDelete({ id })
		getLists()
	}
	const tableRowClassName = ({ row, rowIndex, } : {
		row : any
		rowIndex : number
	}) => {

		let classNames = '';
		if (row.ghost == 2) {
			classNames += 'text-red-900 '
		}
		return classNames;
	}


	getLists()
</script>

<style>
.el-table__row.text-red-900{
	
    color: #f56c6c !important;
}
</style>