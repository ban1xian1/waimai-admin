<template>
	<div>
		<el-card class="!border-none" shadow="never">
			<el-alert type="warning" title="温馨提示：每日/时付息到期还本为日/时利率，到期还本付息为总利率" :closable="false" show-icon />
		</el-card>
		<el-card class="!border-none mb-4" shadow="never">
			<el-form class="mb-[-16px]" :model="queryParams" inline>
				<el-form-item label="项目标题" prop="title">
					<el-input class="w-[200px]" v-model="queryParams.title" clearable placeholder="请输入项目标题" />
				</el-form-item>
				<el-form-item label="投资类型" prop="type">
					<el-select class="w-[200px]" v-model="queryParams.type" clearable placeholder="请选择投资类型">
						<el-option label="全部" value=""></el-option>
						<el-option v-for="(item, index) in dictData.item_type" :key="index" :label="item.name"
							:value="item.value" />
					</el-select>
				</el-form-item>

				<el-form-item label="状态" prop="is_show">
					<el-select class="w-[200px]" v-model="queryParams.is_show" clearable placeholder="请选择状态">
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
			<el-button v-perms="['item.item/add']" type="primary" @click="handleAdd">
				<template #icon>
					<icon name="el-icon-Plus" />
				</template>
				新增
			</el-button>
			<el-button v-perms="['item.item/delete']" :disabled="!selectData.length" @click="handleDelete(selectData)">
				删除
			</el-button>
			<div class="mt-4">
				<el-table :data="pager.lists" @selection-change="handleSelectionChange">
					<el-table-column type="selection" width="55" />
					<el-table-column label="项目信息" min-width="260" show-tooltip-when-overflow>
						<template #default="{ row }">
							<div>项目标题：{{row.title}}</div>
							<div class="flex">投资类型：<dict-value :options="dictData.item_type" :value="row.type" /></div>
							<div>
								<image-contain v-if="row.image" :src="row.image" :width="60" :height="45"
									:preview-src-list="[row.image]" preview-teleported fit="contain" />
							</div>
						</template>
					</el-table-column>
					<el-table-column label="项目配置" min-width="260" show-tooltip-when-overflow>
						<template #default="{ row }">
							<div>投资额：{{row.min_money}} - {{row.max_money}}</div>
							<div>
								利率：{{row.rate}}%
							</div>
							<div class="flex">
								周期：{{row.cycle}}
								<dict-value :options="dictData.item_time_type" :value="row.type_time" />
							</div>
							<div>限制等级：
								<text v-if="row.limit_vip_type==1">不限</text>
								<text v-if="row.limit_vip_type==2">仅限{{row.vip_name}}</text>
								<text v-if="row.limit_vip_type==3">{{row.vip_name}} 及以上</text>
							</div>
							<div>限购次数：{{row.limit_num}}</div>
						</template>
					</el-table-column>
					<el-table-column label="项目进度" min-width="160" show-tooltip-when-overflow>
						<template #default="{ row }">
							<div>项目进度：{{row.progress}}</div>
							<div>自增进度：{{row.progress_auto}}</div>
						</template>
					</el-table-column>
					<el-table-column label="状态" prop="is_show">
						<template #default="{ row }">
							<dict-value :options="dictData.show_status" :value="row.is_show" />
						</template>
					</el-table-column>
					<el-table-column label="首页推荐" prop="is_index">
						<template #default="{ row }">
							<el-switch v-perms="['item.item/updateIndexStatus']" v-model="row.is_index"
								:active-value="1" :inactive-value="0" @change="changeIndexStatus($event, row.id)" />
						</template>
					</el-table-column>
					<el-table-column label="排序" prop="sort" show-overflow-tooltip />
					<el-table-column label="操作" width="120" fixed="right">
						<template #default="{ row }">
							<el-button v-perms="['item.item/edit']" type="primary" link @click="handleEdit(row)">
								编辑
							</el-button>
							<el-button v-perms="['item.item/delete']" type="danger" link @click="handleDelete(row.id)">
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

<script lang="ts" setup name="itemLists">
	import { usePaging } from '@/hooks/usePaging'
	import { useDictOptions, useDictData } from '@/hooks/useDictOptions'
	import { apiDaylistsLists, apiItemDelete, updateIndexStatus } from '@/api/item'
	import { timeFormat } from '@/utils/util'
	import feedback from '@/utils/feedback'
	import EditPopup from './edit.vue'

	const editRef = shallowRef<InstanceType<typeof EditPopup>>()
	// 是否显示编辑框
	const showEdit = ref(false)


	// 查询条件
	const queryParams = reactive({
		type: '',
		title: '',
		is_show: ''
	})

	// 选中数据
	const selectData = ref<any[]>([])

	// 表格选择后回调事件
	const handleSelectionChange = (val : any[]) => {
		selectData.value = val.map(({ id }) => id)
	}

	// 获取字典数据
	const { dictData } = useDictData('item_type,show_status,limit_vip_type,item_time_type')

	// 分页相关
	const { pager, getLists, resetParams, resetPage } = usePaging({
		fetchFun: apiDaylistsLists,
		params: queryParams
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
		await apiItemDelete({ id })
		getLists()
	}

	const changeIndexStatus = async (is_index : any, id : number) => {
		try {
			await updateIndexStatus({
				id,
				is_index
			})
		} catch (error) {
			getLists()
		}
	}

	getLists()
</script>