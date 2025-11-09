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
						<el-option v-for="(item, index) in dictData.recharge_type" :key="index" :label="item.name"
							:value="item.value" />
					</el-select>
				</el-form-item>
				<el-form-item label="名称" prop="name">
					<el-input class="w-[280px]" v-model="queryParams.name" clearable placeholder="请输入名称" />
				</el-form-item>
				<el-form-item label="是否显示" prop="is_show">
					<el-select class="w-[280px]" v-model="queryParams.is_show" clearable placeholder="请选择是否显示">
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
			<el-button v-perms="['setting.recharge_method/add']" type="primary" @click="handleAdd">
				<template #icon>
					<icon name="el-icon-Plus" />
				</template>
				新增
			</el-button>
			<el-button v-perms="['setting.recharge_method/delete']" :disabled="!selectData.length"
				@click="handleDelete(selectData)">
				删除
			</el-button>
			<div class="mt-4">
				<el-table :data="pager.lists" @selection-change="handleSelectionChange">
					<el-table-column type="selection" width="55" />
					<el-table-column label="所属语言" prop="lang_name" show-overflow-tooltip />
					<el-table-column label="类型" prop="type">
						<template #default="{ row }">
							<dict-value :options="dictData.recharge_type" :value="row.type" :config="{ key: 'value', label: 'name' }" />
						</template>
					</el-table-column>
					<el-table-column label="名称" prop="name" show-overflow-tooltip />
					<el-table-column label="LOGO" min-width="100">
					    <template #default="{ row }">
					        <image-contain
					            v-if="row.logo"
					            :src="row.logo"
					            :width="60"
					            :height="45"
					            :preview-src-list="[row.logo]"
					            preview-teleported
					            fit="contain"
					        />
					    </template>
					</el-table-column>
					<el-table-column label="详情" min-width="200">
						<template #default="{ row }">
							<!-- USDT -->
							<div v-if="row.type==1">
								<div>地址：{{row.account}}</div>
								二维码：
								<image-contain v-if="row.img" :src="row.img" :width="60" :height="45"
									:preview-src-list="[row.img]" preview-teleported fit="contain" />
							</div>
							<!-- 扫码 -->
							<div v-if="row.type==2">
								<div>账号：{{row.account}}</div>
								二维码：
								<image-contain v-if="row.img" :src="row.img" :width="60" :height="45"
									:preview-src-list="[row.img]" preview-teleported fit="contain" />
							</div>
							
							<!-- 银行卡-->
							<div v-if="row.type==3">
								<div>银行：{{row.bank_name}}</div>
								<div>账号：{{row.account}}</div>
								<div>姓名：{{row.bank_username}}</div>
							</div>
							
							<!-- 优盾钱包 -->
							<div v-if="row.type==5">
								<div>主币种编号：{{row.main_coin_type}}</div>
								<div>子币种编号：{{row.coin_type}}</div>
							</div>
							
							<!-- 自定义地址 -->
							<div v-if="row.type==7">
								<div>限制等级：{{row.vip_name}}</div>
							</div>
						</template>
					</el-table-column>
					<el-table-column label="货币符号" prop="symbol" show-overflow-tooltip />
					<el-table-column label="汇率" prop="rate" show-overflow-tooltip />
					<el-table-column label="精度" prop="precision" show-overflow-tooltip />
					<el-table-column label="需上传凭证" min-width="100">
						<template #default="{ row }">
							<el-button v-if="row.is_voucher" link type="success">需要</el-button>
							<el-button v-if="!row.is_voucher" link type="info">不需要</el-button>
						</template>
					</el-table-column>
					<!-- <el-table-column label="是否跳转客服" min-width="100">
						<template #default="{ row }">
							<el-button v-if="row.is_kefu" link type="success">跳转</el-button>
							<el-button v-if="!row.is_kefu" link type="info">不跳转</el-button>
						</template>
					</el-table-column> -->
					<el-table-column label="状态" min-width="120">
						<template #default="{ row }">
							<div>
								<el-button v-if="row.is_show"   @click="changeStatus(0, row.id)" size="small" type="success">显示</el-button>
								<el-button v-if="!row.is_show"   @click="changeStatus(1, row.id)" size="small" type="warning">隐藏</el-button>
							<!-- <el-switch v-perms="['setting.recharge_method/updateStatus']"
								:active-value="1" :inactive-value="0" @change="changeStatus($event, row.id)" /> -->
							</div>
						</template>
					</el-table-column>
					<el-table-column label="排序" prop="sort" show-overflow-tooltip />
					<el-table-column label="操作" width="120" fixed="right">
						<template #default="{ row }">
							<el-button v-perms="['setting.recharge_method/edit']" type="primary" link
								@click="handleEdit(row)">
								编辑
							</el-button>
							<el-button v-perms="['setting.recharge_method/delete']" type="danger" link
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

<script lang="ts" setup name="rechargeMethodLists">
	import {
		usePaging
	} from '@/hooks/usePaging'
	import {
		useDictData
	} from '@/hooks/useDictOptions'
	import {
		useDictOptions
	} from '@/hooks/useDictOptions'
	import {
		apiRechargeMethodLists,
		apiRechargeMethodDelete,
		apiRechargeMethodStatus
	} from '@/api/setting/recharge_method'
	import {
		apiLanguageAll
	} from '@/api/setting/language'
	import feedback from '@/utils/feedback'
	import EditPopup from './edit.vue'

	const editRef = shallowRef < InstanceType < typeof EditPopup >> ()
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
	const selectData = ref < any[] > ([])

	// 表格选择后回调事件
	const handleSelectionChange = (val: any[]) => {
		selectData.value = val.map(({
			id
		}) => id)
	}

	// 获取字典数据
	const {
		dictData
	} = useDictData('recharge_type,show_status')

	// 分页相关
	const {
		pager,
		getLists,
		resetParams,
		resetPage
	} = usePaging({
		fetchFun: apiRechargeMethodLists,
		params: queryParams
	})

	const {
		optionsData
	} = useDictOptions < {
		languages: any[]
	} > ({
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
	const handleEdit = async (data: any) => {
		showEdit.value = true
		await nextTick()
		editRef.value?.open('edit')
		editRef.value?.setFormData(data)
	}

	// 删除
	const handleDelete = async (id: number | any[]) => {
		await feedback.confirm('确定要删除？')
		await apiRechargeMethodDelete({
			id
		})
		getLists()
	}

	const changeStatus = async (is_show: any, id: number) => {
		try {
			await apiRechargeMethodStatus({
				id,
				is_show
			})
			getLists()
		} catch (error) {
			getLists()
		}
	}

	getLists()
</script>
