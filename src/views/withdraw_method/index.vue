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
				<el-form-item label="类型" prop="type">
					<el-select class="w-[280px]" v-model="queryParams.type" clearable placeholder="请选择类型">
						<el-option label="全部" value=""></el-option>
						<el-option v-for="(item, index) in dictData.withdraw_type" :key="index" :label="item.name"
							:value="item.value" />
					</el-select>
				</el-form-item>
				<el-form-item label="名称" prop="name">
					<el-input class="w-[280px]" v-model="queryParams.name" clearable placeholder="请输入名称" />
				</el-form-item>
				<el-form-item label="显示状态" prop="is_show">
					<el-select class="w-[280px]" v-model="queryParams.is_show" clearable placeholder="请选择显示状态">
						<el-option label="全部" value=""></el-option>
						<el-option v-for="(item, index) in dictData.show_status" :key="index" :label="item.name"
							:value="item.value" />
					</el-select>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="resetPage">查询</el-button>
					<el-button @click="resetParams">重置</el-button>
				</el-form-item>
			</el-form>
		</el-card>
		<el-card class="!border-none" v-loading="pager.loading" shadow="never">
			<el-button v-perms="['withdraw.withdraw_method/add']" type="primary" @click="handleAdd">
				<template #icon>
					<icon name="el-icon-Plus" />
				</template>
				新增
			</el-button>
			<el-button v-perms="['withdraw.withdraw_method/delete']" :disabled="!selectData.length"
				@click="handleDelete(selectData)">
				删除
			</el-button>
			<div class="mt-4">
				<el-table :data="pager.lists" @selection-change="handleSelectionChange">
					<el-table-column type="selection" width="55" />
					<el-table-column label="所属语言" prop="lang_name" show-overflow-tooltip />
					<el-table-column label="类型" prop="type">
						<template #default="{ row }">
							<dict-value :options="dictData.withdraw_type" :value="row.type" />
						</template>
					</el-table-column>
					<el-table-column label="名称" prop="name" show-overflow-tooltip />
					<el-table-column label="LOGO" prop="logo">
						<template #default="{ row }">
							<el-image style="width:50px;height:50px;" :src="row.logo" />
						</template>
					</el-table-column>
					<el-table-column label="货币符号" prop="symbol" show-overflow-tooltip />
					<el-table-column label="汇率" prop="rate" show-overflow-tooltip />
					<el-table-column label="显示精度" prop="precision" show-overflow-tooltip />
					<el-table-column label="手续费" prop="charge" show-overflow-tooltip>
						<template #default="{ row }">
							<div>{{row.charge}}%</div>
						</template>
					</el-table-column>
					<el-table-column label="显示状态" prop="is_show">
						<template #default="{ row }">
							<dict-value :options="dictData.show_status" :value="row.is_show" />
						</template>
					</el-table-column>
					<el-table-column label="排序" prop="sort" show-overflow-tooltip />
					<el-table-column label="操作" width="120" fixed="right">
						<template #default="{ row }">
							<el-button v-perms="['withdraw.withdraw_method/edit']" type="primary" link
								@click="handleEdit(row)">
								编辑
							</el-button>
							<el-button v-perms="['withdraw.withdraw_method/delete']" type="danger" link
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

<script lang="ts" setup name="withdrawMethodLists">
	import { usePaging } from '@/hooks/usePaging'
	import { useDictData,useDictOptions } from '@/hooks/useDictOptions'
	import { apiWithdrawMethodLists, apiWithdrawMethodDelete } from '@/api/withdraw_method'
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
		type: '',
		name: '',
		is_show: ''
	})

	// 选中数据
	const selectData = ref<any[]>([])

	// 表格选择后回调事件
	const handleSelectionChange = (val : any[]) => {
		selectData.value = val.map(({ id }) => id)
	}

	// 获取字典数据
	const { dictData } = useDictData('withdraw_type,show_status')

	// 分页相关
	const { pager, getLists, resetParams, resetPage } = usePaging({
		fetchFun: apiWithdrawMethodLists,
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

	// 添加
	const handleAdd = async () => {
		showEdit.value = true
		await nextTick()
		editRef.value?.open('add')
	}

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
		await apiWithdrawMethodDelete({ id })
		getLists()
	}

	getLists()
</script>