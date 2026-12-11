<script setup lang="ts">
const visible = defineModel<boolean>({ required: true })
</script>

<template>
  <el-dialog
    v-model="visible"
    class="user-trend-dialog"
    width="1000px"
    top="6vh"
    append-to-body
    destroy-on-close
  >
    <template v-if="$slots.header" #header="headerProps">
      <slot name="header" v-bind="headerProps" />
    </template>
    <slot />
  </el-dialog>
</template>

<style>
.user-trend-dialog.el-dialog {
  --el-dialog-bg-color: #fffcf7;
  --el-dialog-border-radius: var(--radius-md);
  --el-dialog-box-shadow: var(--shadow-lg);
  --el-dialog-padding-primary: clamp(12px, 2vw, 24px);
  display: flex;
  flex-direction: column;
  max-width: calc(100% - 24px);
  max-height: calc(94dvh - 12px);
  margin-bottom: 0;
}

.user-trend-dialog .el-dialog__header {
  flex-shrink: 0;
  border-bottom: 1px solid var(--stroke);
  padding-bottom: 12px;
}

.user-trend-dialog .el-dialog__title {
  color: var(--ink);
  font-weight: 700;
}

.user-trend-dialog .el-dialog__body {
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding-top: 12px;
}

@media (max-width: 680px) {
  .user-trend-calendar .el-date-range-picker {
    width: min(322px, calc(100vw - 24px));
    max-height: min(380px, calc(50dvh - 36px));
    overflow-y: auto;
    overscroll-behavior: contain;
  }

  .user-trend-calendar .el-picker-panel__body {
    min-width: 0;
  }

  .user-trend-calendar .el-date-range-picker__content {
    display: block;
    width: 100%;
    padding: 12px;
  }

  .user-trend-calendar .el-date-range-picker__content.is-left {
    border-right: 0;
    border-bottom: 1px solid var(--el-datepicker-inner-border-color);
  }
}
</style>
