//todo-add.js
Page({
  data: {
    project_id: '',
    title: '',
    create_time: '',
    imageUrls: [],
    tempFilePaths: []
  },
  onLoad: function() {
    // 设置默认时间为当前时间
    const now = new Date();
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const day = now.getDate().toString().padStart(2, '0');
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const defaultTime = `${year}-${month}-${day} ${hours}:${minutes}`;
    this.setData({
      create_time: defaultTime
    });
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
        
        // 模拟上传到服务器，实际应该调用wx.uploadFile
        that.setData({
          tempFilePaths: tempFilePaths,
          imageUrls: tempFilePaths // 在实际应用中，这里应该是服务器返回的图片URLs数组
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
  submitForm: function() {
    const { project_id, title, create_time, imageUrl } = this.data;
    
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
    
    // 生成唯一ID
    const id = Date.now().toString();
    
    // 构建任务对象
    const todoItem = {
      id,
      project_id,
      title,
      create_time,
      imageUrls: this.data.imageUrls
    };
    
    // 从本地存储获取现有任务列表
    let todoList = wx.getStorageSync('todoList') || [];
    
    // 添加新任务
    todoList.unshift(todoItem); // 添加到列表开头
    
    // 保存到本地存储
    wx.setStorageSync('todoList', todoList);
    
    // 显示成功提示并返回
    wx.showToast({
      title: '添加成功',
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