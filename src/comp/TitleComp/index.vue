<script setup lang="ts">
interface Props {
	num: string;
	name: string;
	hasEditBtn?: boolean;
	btnDisabled?: boolean;
	hasBottomLine?: boolean;
}
const props = withDefaults(defineProps<Props>(), {
	num: '',
	name: '标题',
	hasEditBtn: false,
	btnDisabled: false,
	hasBottomLine: true
});
const emit = defineEmits(['click-btn']);

function handleEdit(): void {
	emit('click-btn');
}
</script>

<template>
	<div :class="['step-title', props.hasBottomLine ? 'bottom__line' : '']">
		<i class="num">{{ props.num }}</i>
		<b>{{ props.name }}</b>
		<slot name="status"></slot>
		<div style="float: right">
			<!-- 右边的操作按钮	-->
			<slot name="operate"></slot>
			<el-button v-if="props.hasEditBtn" type="primary" @click="handleEdit" :disabled="btnDisabled" style="font-size: 12px">
				<i class="iconfont trd-bianji" style="font-size: 14px" />&nbsp;编辑
			</el-button>
		</div>
	</div>
</template>

<style lang="scss">
.bottom__line {
	margin-bottom: 20px;
	border-bottom: 1px #f3f3f3 solid;
}
.step-title {
	width: 100%;
	padding-bottom: 20px;
	line-height: 26px;
	b {
		color: #373940;
	}
	.num {
		position: relative;
		box-sizing: border-box;
		display: block;
		float: left;
		width: 22px;
		height: 18px;
		padding-left: 5px;
		margin: 4px 5px 0;
		font-size: 12px;
		font-style: normal;
		line-height: 18px;
		color: var(--el-color-primary);
		text-align: left;
		background: url('../../assets/icons/step_title.svg') no-repeat;
		background-size: 100%;
	}
	span.tip {
		display: inline-block;
		padding-left: 10px;
		font-size: 12px;
		color: #6b6d74;
	}
}
</style>
