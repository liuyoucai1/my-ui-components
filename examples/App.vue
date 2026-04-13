<template>
  <div id="app">
    <h1>My UI Components 示例</h1>
    
    <section>
      <h2>Button 按钮</h2>
      <div class="demo-block">
        <MyButton type="primary">主要按钮</MyButton>
        <MyButton type="success">成功按钮</MyButton>
        <MyButton type="warning">警告按钮</MyButton>
        <MyButton type="danger">危险按钮</MyButton>
        <MyButton type="info">信息按钮</MyButton>
        <MyButton>默认按钮</MyButton>
      </div>
      
      <div class="demo-block">
        <MyButton type="primary" plain>朴素按钮</MyButton>
        <MyButton type="success" plain>朴素按钮</MyButton>
      </div>
      
      <div class="demo-block">
        <MyButton type="primary" round>圆角按钮</MyButton>
        <MyButton type="primary" circle>圆</MyButton>
      </div>
      
      <div class="demo-block">
        <MyButton type="primary" size="large">大型按钮</MyButton>
        <MyButton type="primary">默认按钮</MyButton>
        <MyButton type="primary" size="small">小型按钮</MyButton>
      </div>
      
      <div class="demo-block">
        <MyButton type="primary" loading>加载中</MyButton>
        <MyButton type="primary" disabled>禁用按钮</MyButton>
      </div>
    </section>
    
    <section>
      <h2>Input 输入框</h2>
      <div class="demo-block">
        <MyInput v-model="inputValue" placeholder="请输入内容" style="width: 300px;"></MyInput>
        <p>输入值: {{ inputValue }}</p>
      </div>
      
      <div class="demo-block">
        <MyInput v-model="inputValue2" placeholder="可清空" clearable style="width: 300px;"></MyInput>
      </div>
      
      <div class="demo-block">
        <MyInput v-model="inputValue3" placeholder="显示字数限制" maxlength="20" show-word-limit style="width: 300px;"></MyInput>
      </div>
    </section>
    
    <section>
      <h2>Card 卡片</h2>
      <div class="demo-block">
        <MyCard header="卡片标题" style="width: 400px;">
          <p>这是卡片的内容区域</p>
          <p>可以放置任何内容</p>
        </MyCard>
      </div>
    </section>
    
    <section>
      <h2>Modal 对话框</h2>
      <div class="demo-block">
        <MyButton type="primary" @click="modalVisible = true">打开对话框</MyButton>
        
        <MyModal v-model="modalVisible" title="对话框标题">
          <p>这是对话框的内容</p>
          <p>可以放置任何内容</p>
          <template #footer>
            <MyButton @click="modalVisible = false">取消</MyButton>
            <MyButton type="primary" @click="handleConfirm">确定</MyButton>
          </template>
        </MyModal>
      </div>
    </section>
    
    <section>
      <h2>Select 选择器</h2>
      <div class="demo-block">
        <MySelect 
          v-model="selectValue" 
          :options="selectOptions" 
          placeholder="请选择" 
          style="width: 300px;"
        ></MySelect>
        <p>选中值: {{ selectValue }}</p>
      </div>
      
      <div class="demo-block">
        <MySelect 
          v-model="selectValue2" 
          :options="selectOptions" 
          placeholder="可搜索" 
          filterable
          style="width: 300px;"
        ></MySelect>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { MyButton, MyInput, MyCard, MyModal, MySelect } from '../src/index'

const inputValue = ref('')
const inputValue2 = ref('')
const inputValue3 = ref('')

const modalVisible = ref(false)
const handleConfirm = () => {
  alert('确认操作')
  modalVisible.value = false
}

const selectValue = ref('')
const selectValue2 = ref('')
const selectOptions = ref([
  { label: '选项1', value: '1' },
  { label: '选项2', value: '2' },
  { label: '选项3', value: '3' },
  { label: '选项4', value: '4' },
  { label: '选项5', value: '5' }
])
</script>

<style>
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  margin: 0;
  padding: 20px;
  background-color: #f5f7fa;
}

h1 {
  text-align: center;
  color: #303133;
  margin-bottom: 40px;
}

h2 {
  color: #606266;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #e4e7ed;
}

section {
  background: white;
  padding: 30px;
  margin-bottom: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.demo-block {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.demo-block p {
  margin: 0;
  color: #606266;
  font-size: 14px;
}
</style>
