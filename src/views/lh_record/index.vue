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
                <el-form-item label="订单编号" prop="sn">
                    <el-input class="w-[280px]" v-model="queryParams.sn" clearable placeholder="请输入订单编号" />
                </el-form-item>
                <el-form-item label="货币名称" prop="coin_name">
                    <el-input class="w-[280px]" v-model="queryParams.coin_name" clearable placeholder="请输入货币名称" />
                </el-form-item>
                <el-form-item label="创建时间" prop="create_time">
                    <daterange-picker
                        v-model:startTime="queryParams.start_time"
                        v-model:endTime="queryParams.end_time"
                    />
                </el-form-item>
                
                <el-form-item>
                    <el-button type="primary" @click="resetPage">查询</el-button>
                    <el-button @click="resetParams">重置</el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card class="!border-none" v-loading="pager.loading" shadow="never">
            <el-button
                v-perms="['lh.lh_record/delete']"
                :disabled="!selectData.length"
                @click="handleDelete(selectData)"
            >
                删除
            </el-button>
            <div class="mt-4">
                <el-table :data="pager.lists" @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
					<el-table-column label="用户" min-width="150">
						<template #default="{ row }">
							<div>账号：{{row.account}}</div>
							<div>邀请码：{{row.u_sn}}</div>
						</template>
					</el-table-column>
                    <el-table-column label="订单编号" prop="sn" min-width="120" />
					<el-table-column label="货币" min-width="150">
						<template #default="{ row }">
							<div><el-image style="width:50px;height:50px;" :src="row.coin_logo" /></div>
							<div>名称：{{row.coin_name}}</div>
							<div>符号：{{row.coin_symbol}}</div>
						</template>
					</el-table-column>
					<el-table-column label="货币详情" min-width="180">
						<template #default="{ row }">
							<div>买入平台：{{row.coin_buy_name}}</div>
							<div>卖出平台：{{row.coin_sale_name}}</div>
							<div>买入金额：{{row.money_buy}}</div>
							<div>卖出金额：{{row.money_sale}}</div>
						</template>
					</el-table-column>
                    <el-table-column label="投资金额" prop="money" min-width="100" />
                    <el-table-column label="利润" prop="income" min-width="100" />
                    <el-table-column label="创建时间" prop="create_time" min-width="160">
                        <template #default="{ row }">
                          <span>{{ row.create_time ? timeFormat(row.create_time, 'yyyy-mm-dd hh:MM:ss') : '' }}</span>
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" width="80" fixed="right">
                        <template #default="{ row }">
                            <el-button
                                v-perms="['lh.lh_record/delete']"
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

<script lang="ts" setup name="lhRecordLists">
import { usePaging } from '@/hooks/usePaging'
import { useDictData } from '@/hooks/useDictOptions'
import { apiLhRecordLists, apiLhRecordDelete } from '@/api/lh_record'
import { timeFormat } from '@/utils/util'
import feedback from '@/utils/feedback'


// 查询条件
const queryParams = reactive({
    sn: '',
    user_info: '',
    coin_name: '',
    create_time: ''
})

// 选中数据
const selectData = ref<any[]>([])

// 表格选择后回调事件
const handleSelectionChange = (val: any[]) => {
    selectData.value = val.map(({ id }) => id)
}

// 获取字典数据
const { dictData } = useDictData('')

// 分页相关
const { pager, getLists, resetParams, resetPage } = usePaging({
    fetchFun: apiLhRecordLists,
    params: queryParams
})

// 删除
const handleDelete = async (id: number | any[]) => {
    await feedback.confirm('确定要删除？')
    await apiLhRecordDelete({ id })
    getLists()
}

getLists()
</script>

