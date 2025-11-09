<template>
    <div>
        <el-card class="!border-none mb-4" shadow="never">
            <el-form
                class="mb-[-16px]"
                :model="queryParams"
                inline
            >
                <el-form-item label="用户信息" prop="user_id">
                	<el-input class="w-[280px]" v-model="queryParams.user_info" clearable placeholder="账号/邀请码" />
                </el-form-item>
                <el-form-item label="标题" prop="title">
                    <el-input class="w-[280px]" v-model="queryParams.title" clearable placeholder="请输入标题" />
                </el-form-item>
                <el-form-item label="已读状态" prop="read">
                    <el-select class="w-[280px]" v-model="queryParams.read" clearable placeholder="请选择已读状态">
                        <el-option label="全部" value=""></el-option>
                        <el-option 
                            v-for="(item, index) in dictData.read_status"
                            :key="index" 
                            :label="item.name"
                            :value="item.value"
                        />
                    </el-select>
                </el-form-item>
                <el-form-item label="消息类型" prop="notice_type">
                    <el-select class="w-[280px]" v-model="queryParams.notice_type" clearable placeholder="请选择消息类型">
                        <el-option label="全部" value=""></el-option>
                        <el-option 
                            v-for="(item, index) in dictData.notice_type"
                            :key="index" 
                            :label="item.name"
                            :value="item.value"
                        />
                    </el-select>
                </el-form-item>
                <el-form-item label="下单时间" prop="create_time">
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
            <!-- <el-button v-perms="['user.user_notice/add']" type="primary" @click="handleAdd">
                <template #icon>
                    <icon name="el-icon-Plus" />
                </template>
                新增
            </el-button> -->
            <el-button
                v-perms="['user.user_notice/delete']"
                :disabled="!selectData.length"
                @click="handleDelete(selectData)"
            >
                删除
            </el-button>
            <div class="mt-4">
                <el-table :data="pager.lists" @selection-change="handleSelectionChange" :row-class-name="tableRowClassName">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="用户" show-overflow-tooltip>
                    	<template #default="{ row }">
                    		<div>账号：{{row.account}}</div>
                    		<div>邀请码：{{row.u_sn}}</div>
                            <div>用户名：{{row.card_name ? row.card_name : '未认证'}}</div>
                    	</template>
                    </el-table-column>
                    <el-table-column label="标题" prop="title" show-overflow-tooltip />
                    <el-table-column label="已读状态" prop="read">
                        <template #default="{ row }">
                            <dict-value :options="dictData.read_status" :value="row.read" />
                        </template>
                    </el-table-column>
                    <el-table-column label="消息类型" prop="notice_type">
                        <template #default="{ row }">
                            <dict-value :options="dictData.notice_type" :value="row.notice_type" />
                        </template>
                    </el-table-column>
                    <el-table-column label="创建时间" prop="create_time" show-overflow-tooltip />
                    <el-table-column label="操作" width="120" fixed="right">
                        <template #default="{ row }">
                             <!-- <el-button
                                v-perms="['user.user_notice/edit']"
                                type="primary"
                                link
                                @click="handleEdit(row)"
                            >
                                编辑
                            </el-button> -->
                            <el-button
                                v-perms="['user.user_notice/delete']"
                                type="danger"
                                link
                                @click="handleDelete(row.id)"
                            >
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

<script lang="ts" setup name="userNoticeLists">
import { usePaging } from '@/hooks/usePaging'
import { useDictData } from '@/hooks/useDictOptions'
import { apiUserNoticeLists, apiUserNoticeDelete } from '@/api/user_notice'
import { timeFormat } from '@/utils/util'
import feedback from '@/utils/feedback'
import EditPopup from './edit.vue'

const editRef = shallowRef<InstanceType<typeof EditPopup>>()
// 是否显示编辑框
const showEdit = ref(false)


// 查询条件
const queryParams = reactive({
    user_info: '',
    title: '',
    read: '',
    notice_type: '',
    create_time: '',
	start_time: '',
	end_time: '',
    ghost: ''
})

// 选中数据
const selectData = ref<any[]>([])

// 表格选择后回调事件
const handleSelectionChange = (val: any[]) => {
    selectData.value = val.map(({ id }) => id)
}

// 获取字典数据
const { dictData } = useDictData('read_status,notice_type,user_type')

// 分页相关
const { pager, getLists, resetParams, resetPage } = usePaging({
    fetchFun: apiUserNoticeLists,
    params: queryParams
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
    await apiUserNoticeDelete({ id })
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

