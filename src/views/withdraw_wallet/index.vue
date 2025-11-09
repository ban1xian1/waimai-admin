<template>
	<div>
		<el-card class="!border-none mb-4" shadow="never">
			<el-form class="mb-[-16px]" :model="queryParams" inline>
				<el-form-item label="所属语言" prop="lang_id">
					<el-select class="w-[280px]" v-model="queryParams.lang_id" placeholder="请选择所属语言" clearable>
						<el-option label="通用" :value="0" />
						<el-option v-for="item in optionsData.languages" :key="item.id" :label="item.name"
							:value="item.id" />
					</el-select>
				</el-form-item>
				<el-form-item label="用户信息" prop="user_id">
					<el-input class="w-[280px]" v-model="queryParams.user_info" clearable placeholder="账号/邀请码" />
				</el-form-item>
				<el-form-item label="类型" prop="type">
					<el-select class="w-[280px]" v-model="queryParams.type" clearable placeholder="请选择类型">
						<el-option label="全部" value=""></el-option>
						<el-option v-for="(item, index) in dictData.withdraw_type" :key="index" :label="item.name"
							:value="item.value" />
					</el-select>
				</el-form-item>
				<el-form-item label="是否禁用" prop="is_disable">
					<el-select class="w-[280px]" v-model="queryParams.is_disable" clearable placeholder="请选择是否禁用">
						<el-option label="全部" value=""></el-option>
						<el-option v-for="(item, index) in dictData.system_disable" :key="index" :label="item.name"
							:value="item.value" />
					</el-select>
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
			<el-button v-perms="['withdraw.withdraw_wallet/delete']" :disabled="!selectData.length"
				@click="handleDelete(selectData)">
				删除
			</el-button>
			<div class="mt-4">
				<el-table :data="pager.lists" @selection-change="handleSelectionChange" :row-class-name="tableRowClassName">
					<el-table-column type="selection" min-width="55" />
					<el-table-column label="所属语言" prop="lang_name" min-width="55" />
					<el-table-column label="用户" min-width="150">
						<template #default="{ row }">
							<div>账号：{{row.account}}</div>
							<div>邀请码：{{row.u_sn}}</div>
							<div>用户名：{{row.card_name ? row.card_name : '未认证'}}</div>
						</template>
					</el-table-column>
					<el-table-column label="类型" prop="type" min-width="55">
						<template #default="{ row }">
							<dict-value :options="dictData.withdraw_type" :value="row.type" />
						</template>
					</el-table-column>
					<el-table-column label="提现方式" prop="method_name" min-width="80" />
					<el-table-column label="账户" min-width="150">
						<template #default="{ row }">
							<!-- USDT -->
							<div v-if="row.type==1">
								<span>地址：{{row.account}}</span>
								<div>
									<image-contain v-if="row.img" :src="row.img" :width="45" :height="45"
										:preview-src-list="[row.img]" preview-teleported fit="contain" />
								</div>
							</div>
							<!-- 扫码 -->
							<div v-if="row.type==2">
								<span>账号：{{row.account}}</span>
								<div>
									<image-contain v-if="row.img" :src="row.img" :width="45" :height="45"
										:preview-src-list="[row.img]" preview-teleported fit="contain" />
								</div>
							</div>
							<!-- 银行卡 -->
							<div v-if="row.type==3">
								<div>银行：{{row.bank_name}}</div>
								<div>姓名：{{row.name}}</div>
								<div>卡号：{{row.account}}</div>
							</div>
						</template>
					</el-table-column>
					<el-table-column label="是否禁用" prop="is_disable" min-width="55">
						<template #default="{ row }">
							<dict-value :options="dictData.system_disable" :value="row.is_disable" />
						</template>
					</el-table-column>
					<el-table-column label="创建时间" prop="create_time" min-width="120">
						<template #default="{ row }">
							<span>{{ row.create_time ? timeFormat(row.create_time, 'yyyy-mm-dd hh:MM:ss') : '' }}</span>
						</template>
					</el-table-column>
					<el-table-column label="操作" min-width="120" fixed="right">
						<template #default="{ row }">
							<el-button v-perms="['withdraw.withdraw_wallet/edit']" :type="row.ghost == 1 ? 'primary' : 'danger'" link
								@click="handleEdit(row)">
								编辑
							</el-button>
							<el-button v-perms="['withdraw.withdraw_wallet/delete']" type="danger" link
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
		<edit-popup v-if="showEdit" ref="editRef" :dict-data="dictData" @success="getLists" @close="showEdit = false" />
	</div>
</template>

<script lang="ts" setup name="withdrawWalletLists">
	import { usePaging } from '@/hooks/usePaging'
	import { useDictData, useDictOptions } from '@/hooks/useDictOptions'
	import { apiWithdrawWalletLists, apiWithdrawWalletDelete } from '@/api/withdraw_wallet'
	import { apiLanguageAll } from '@/api/setting/language'
	import { timeFormat } from '@/utils/util'
	import feedback from '@/utils/feedback'
	import EditPopup from './edit.vue'

	const editRef = shallowRef<InstanceType<typeof EditPopup>>()
	// 是否显示编辑框
	const showEdit = ref(false)


	// 查询条件
	const queryParams = reactive({
		lang_id: '',
		user_info: '',
		method_id: '',
		type: '',
		is_disable: '',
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
	const { dictData } = useDictData('withdraw_type,system_disable')

	// 分页相关
	const { pager, getLists, resetParams, resetPage } = usePaging({
		fetchFun: apiWithdrawWalletLists,
		params: queryParams
	})

	const {
		optionsData
	} = useDictOptions<{
		languages : any[]
	}>({
		languages: {
			api: apiLanguageAll
		}
	})

	// 编辑
	const handleEdit = async (data : any) => {
		showEdit.value = true
		await nextTick()
		editRef.value?.open('edit')
		editRef.value?.setFormData(data)
	}

	// 删除
	const handleDelete = async (id : number | any[]) => {
		await feedback.confirm('确定要删除？')
		await apiWithdrawWalletDelete({ id })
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

<style >
.el-table__row.text-red-900{
	
    color: #f56c6c !important;
}
</style>