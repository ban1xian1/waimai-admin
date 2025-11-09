<template>
    <div>
<!--      <el-card class="!border-none mb-4" shadow="never">-->
<!--        <el-form class="mb-[-16px]" :model="queryParams" inline>-->
<!--          <el-form-item label="项目标题" prop="title">-->
<!--            <el-input class="w-[200px]" v-model="queryParams.title" clearable placeholder="请输入项目标题" />-->
<!--          </el-form-item>-->

<!--          <el-form-item label="状态" prop="is_show">-->
<!--            <el-select class="w-[200px]" v-model="queryParams.is_show" clearable placeholder="请选择状态">-->
<!--              <el-option label="全部" value=""></el-option>-->
<!--              <el-option v-for="(item, index) in dictData.show_status" :key="index" :label="item.name"-->
<!--                         :value="item.value" />-->
<!--            </el-select>-->
<!--          </el-form-item>-->
<!--          <el-form-item>-->
<!--            <el-button type="primary" @click="resetPage">查询</el-button>-->
<!--            <el-button @click="resetParams">重置</el-button>-->
<!--          </el-form-item>-->
<!--        </el-form>-->
<!--      </el-card>-->

        <el-card class="!border-none" v-loading="pager.loading" shadow="never">
            <el-button v-perms="['wgt_update/add']" type="primary" @click="handleAdd">
                <template #icon>
                    <icon name="el-icon-Plus" />
                </template>
                新增
            </el-button>
            <el-button
                v-perms="['wgt_update/delete']"
                :disabled="!selectData.length"
                @click="handleDelete(selectData)"
            >
                删除
            </el-button>
            <div class="mt-4">
                <el-table :data="pager.lists" @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="标题" prop="title" show-overflow-tooltip />
                  <el-table-column label="版本" prop="version" show-overflow-tooltip />
                  <el-table-column label="版本编号" prop="version_num" show-overflow-tooltip />
                  <el-table-column label="上传日期" prop="create_time" show-overflow-tooltip >
                    <template #default="{ row }">
                      <span>{{ row.create_time ? timeFormat(row.create_time, 'yyyy-mm-dd hh:MM:ss') : '' }}</span>

                    </template>
                  </el-table-column>

                  <el-table-column label="系统类型"  show-overflow-tooltip >
                 <template #default="{ row }">
                      <span v-if="row.sys_type=='1'">安卓</span>
                      <span v-if="row.sys_type=='2'">苹果</span>
                      <span v-if="row.sys_type=='0'">全部</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="更新包类型" prop="bag_type" show-overflow-tooltip >
                    <template #default="{ row }">
                      <span v-if="row.bag_type=='1'">热更新包</span>
                      <span v-if="row.bag_type=='2'">安装包</span>
                    </template>
                  </el-table-column>
                    <el-table-column label="排序" prop="sort" show-overflow-tooltip />

                    <el-table-column label="操作" width="120" fixed="right">
                        <template #default="{ row }">
                             <el-button
                                v-perms="['wgt_update/edit']"
                                type="primary"
                                link
                                @click="handleEdit(row)"
                            >
                                编辑
                            </el-button>
                            <el-button
                                v-perms="['wgt_update/delete']"
                                type="danger"
                                link
                                @click="handleDelete([row.id])"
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

<script lang="ts" setup name="updateLists">
import { usePaging } from '@/hooks/usePaging'
import { useDictData } from '@/hooks/useDictOptions'

import { timeFormat } from '@/utils/util'
import feedback from '@/utils/feedback'
import EditPopup from './edit.vue'
import {apiAppudateDelete, apiAppudateLists} from "@/api/wgtupdate";
import config from "@/config";

const editRef = shallowRef<InstanceType<typeof EditPopup>>()
// 是否显示编辑框
const showEdit = ref(false)


// 查询条件
const queryParams = reactive({

})

// 选中数据
const selectData = ref<any[]>([])

// 表格选择后回调事件
const handleSelectionChange = (val: any[]) => {
    selectData.value = val.map(({ id }) => id)
}

// 获取字典数据
const { dictData } = useDictData('show_status')

// 分页相关
const { pager, getLists, resetParams, resetPage } = usePaging({
    fetchFun: apiAppudateLists,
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
    await apiAppudateDelete({ id })
    getLists()
}


const action = ref(`${config.baseUrl}/`)
getLists()
</script>

