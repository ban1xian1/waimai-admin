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
                <el-form-item label="上级" prop="parent_id">
                    <el-input class="w-[280px]" v-model="queryParams.parent_info" clearable placeholder="账号/邀请码" />
                </el-form-item>
                <el-form-item label="代数" prop="level">
                    <el-input class="w-[280px]" v-model="queryParams.level" clearable placeholder="请输入代数" />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="resetPage">查询</el-button>
                    <el-button @click="resetParams">重置</el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card class="!border-none" v-loading="pager.loading" shadow="never">
            <div class="mt-4">
                <el-table :data="pager.lists" @selection-change="handleSelectionChange" :row-class-name="tableRowClassName">
                    <el-table-column label="用户">
						<template #default="{ row }">
							<div>账号：{{row.u1_mobile}}</div>
							<div>用户名：{{row.card_name ? row.card_name : '未认证'}}</div>
							<div>邀请码：{{row.u1_sn}}</div>
						</template>
					</el-table-column>
                    <el-table-column label="上级">
                    	<template #default="{ row }">
                    		<div>账号：{{row.u2_mobile}}</div>
                    		<div>邀请码：{{row.u2_sn}}</div>
                    	</template>
                    </el-table-column>
					<el-table-column label="层级">
						<template #default="{ row }">
							<div>一代：{{row.team_top.top_account}}</div>
							<div>代数：{{row.level}}代</div>
						</template>
					</el-table-column>
					<el-table-column label="余额" prop="u1_user_money"/>
					<el-table-column label="充提差">
						<template #default="{ row }">
							<div>充提差：
								<span v-if="row.u1_total_recharge - row.u1_total_withdraw < 0"
									class="text-danger font-bold">{{row.u1_total_recharge - row.u1_total_withdraw}}</span>
								<span
									v-if="row.u1_total_recharge - row.u1_total_withdraw >= 0">{{row.u1_total_recharge - row.u1_total_withdraw}}</span>
							</div>
						</template>
					</el-table-column>
					<el-table-column label="时间" prop="create_time" min-width="120" />
                    <el-table-column label="团队">
						<template #default="{ row }">
							<el-button v-if="row.team_num>0" type="primary" @click="team(row.user_id)">打开</el-button>
                            <div v-if="row.team_num == 0">暂无</div>
						</template>
					</el-table-column>
                </el-table>
            </div>
            <div class="flex mt-4 justify-end">
                <pagination v-model="pager" @change="getLists" />
            </div>
        </el-card>

        <el-dialog
    v-model="dialogVisible"
    title="团队"
    width="1000px"
  >
  <el-table
      :data="content"
      style="width: 100%"
      row-key="id"
      lazy
      :row-class-name="tableRowClassName"
      :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
    >
      <el-table-column prop="account" label="帐号" />
      <el-table-column prop="user_money" label="余额" />
      <el-table-column prop="total_recharge" label="总充值" />
      <el-table-column prop="total_withdraw" label="累积提现" />
      <el-table-column prop="total_invest" label="累计投资" />
      <!-- <el-table-column label="启用提现状态" >
        <template #default="{ row }">
          <div v-if="row.is_withdraw==1">启用</div>
          <div v-if="row.is_withdraw==0">禁用</div>
        </template>
        </el-table-column> -->
        <el-table-column label="是否禁用" >
        <template #default="{ row }">
          <div v-if="row.is_open==1">是</div>
          <div v-if="row.is_open==0">否</div>
        </template>
        </el-table-column> 
      
    </el-table>
</el-dialog>
    </div>
</template>

<script lang="ts" setup name="userRelationLists">
import { usePaging } from '@/hooks/usePaging'
import { apiUserRelationLists, apiUserRelationGetlevelstree } from '@/api/user_relation'
const dialogVisible = ref(false)
interface Tree {
  label: string
  children?: Tree[]
}

const content = ref([])
console.log('触发2');
// 查询条件
const queryParams = reactive({
    user_info: '',
    parent_info: '',
    level: '',
	type:''
})


// 分页相关
const { pager, getLists, resetParams, resetPage } = usePaging({
    fetchFun: apiUserRelationLists,
    params: queryParams
})
const team = ( id : number ) => {
    apiUserRelationGetlevelstree({user_id:id}).then(res => {
        console.log(res)
        content.value = res
        dialogVisible.value = true
        console.log(content.value)
    })
    // dialogVisible.value = true
}

const tableRowClassName = ({ row, rowIndex, } : {
		row : any
		rowIndex : number
	}) => {
		let classNames = '';
		if (row.u1_ghost == 2) {
			classNames += 'text-red-900 '
		}else if (row.is_open == 1) {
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

