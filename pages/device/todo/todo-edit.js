//todo-edit.js
Page({
  data: {
    id: '',
    project_id: '',
    title: '',
    create_time: '',
    imageUrls: [],
    tempFilePaths: []
  },
  onLoad: function(options) {
    // 获取任务ID
    const id = options.id;
    
    // 从本地存储加载任务数据
    let todoList = wx.getStorageSync('todoList') || [];
    let todoItem = todoList.find(item => item.id === id);
    
    if (todoItem) {
      this.setData({
        id: todoItem.id,
        project_id: todoItem.project_id,
        title: todoItem.title,
        create_time: todoItem.create_time,
        imageUrls: todoItem.imageUrls || [],
        tempFilePaths: todoItem.imageUrls || []
      });
    } else {
      wx.showToast({
        title: '未找到任务数据',
        icon: 'none',
        success: function() {
          setTimeout(() => {
            wx.navigateBack();
          }, 1500);
        }
      });
    }
  },
  inputProjectId: function(e) {
    this.setData({
      project_id: e.detail.value
    });
  },
  inputTitle: function(e) {
    this.setData({
      title: e.detail.value
    });
  },
  bindDateChange: function(e) {
    // 处理日期选择
    this.setData({
      create_time: e.detail.value
    });
  },
  uploadImage: function() {
    const that = this;
    const maxCount = 9 - that.data.tempFilePaths.length;
    
    if (maxCount <= 0) {
      wx.showToast({
        title: '最多只能上传9张图片',
        icon: 'none'
      });
      return;
    }
    
    wx.chooseMedia({
      count: maxCount,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success(res) {
        const newTempFilePaths = res.tempFiles.map(file => file.tempFilePath);
        const tempFilePaths = [...that.data.tempFilePaths, ...newTempFilePaths];
        
        // 模拟上传到服务器
        that.setData({
          tempFilePaths: tempFilePaths,
          imageUrls: tempFilePaths
        });
      }
    });
  },
  removeImage: function(e) {
    const index = e.currentTarget.dataset.index;
    const tempFilePaths = this.data.tempFilePaths.filter((_, i) => i !== index);
    const imageUrls = this.data.imageUrls.filter((_, i) => i !== index);
    
    this.setData({
      tempFilePaths: tempFilePaths,
      imageUrls: imageUrls
    });
  },
  updateTodo: function() {
    const { id, project_id, title, create_time } = this.data;
    
    // 表单验证
    if (!project_id) {
      wx.showToast({
        title: '请输入项目ID',
        icon: 'none'
      });
      return;
    }
    
    if (!title) {
      wx.showToast({
        title: '请输入任务标题',
        icon: 'none'
      });
      return;
    }
    
    // 从本地存储获取现有任务列表
    let todoList = wx.getStorageSync('todoList') || [];
    
    // 更新任务
    todoList = todoList.map(item => {
      if (item.id === id) {
        return {
          ...item,
          project_id,
          title,
          create_time,
          imageUrls: this.data.imageUrls
        };
      }
      return item;
    });
    
    // 保存到本地存储
    wx.setStorageSync('todoList', todoList);
    
    // 显示成功提示并返回
    wx.showToast({
      title: '更新成功',
      icon: 'success',
      duration: 1500,
      success: function() {
        setTimeout(() => {
          wx.navigateBack();
        }, 1500);
      }
    });
  },
  backToHome: function() {
    wx.navigateBack();
  }
});