<template>
    <div>
        <el-form label-width="70px">
            <el-form-item label="测试内容">
                <el-input class="w-[400px]" v-bind="content" />
            </el-form-item>
        </el-form>
    </div>
</template>
<script lang="ts" setup>
import type { PropType } from 'vue'
defineProps({
    content: {
    	type: Object as PropType<Record<string, any[]>>,
    	default: () => ({})
    }
})
</script>

<style lang="scss" scoped></style>
