//todo.js
Page({
  data: {
    todoList: [],
    searchText: '',
    showSearch: false,
    scrollTop: 0
  },
  onLoad: function() {
    // 初始化加载数据
    this.loadTodoList();
  },
  onShow: function() {
    // 每次显示页面时重新加载数据
    this.loadTodoList();
  },
  loadTodoList: function() {
    // 从本地存储加载数据
    let todoList = wx.getStorageSync('todoList') || [];
    this.setData({
      todoList: todoList
    });
  },
  inputSearch: function(e) {
    const value = e.detail.value;
    this.setData({
      searchText: value,
      showSearch: value.length > 0
    });
  },
  submitSearch: function() {
    // 实现搜索功能
    const keyword = this.data.searchText;
    let todoList = wx.getStorageSync('todoList') || [];
    let filteredList = todoList.filter(item => 
      item.title.includes(keyword) || item.project_id.includes(keyword)
    );
    this.setData({
      todoList: filteredList
    });
  },
  clearSearch: function() {
    this.setData({
      searchText: '',
      showSearch: false
    });
    this.loadTodoList();
  },
  goToAdd: function() {
    wx.navigateTo({
      url: './todo-add'
    });
  },
  goToEdit: function(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `./todo-edit?id=${id}`
    });
  },
  deleteTodo: function(e) {
    const id = e.currentTarget.dataset.id;
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这条记录吗？',
      success: (res) => {
        if (res.confirm) {
          let todoList = wx.getStorageSync('todoList') || [];
          todoList = todoList.filter(item => item.id !== id);
          wx.setStorageSync('todoList', todoList);
          this.loadTodoList();
          wx.showToast({
            title: '删除成功',
            icon: 'success'
          });
        }
      }
    });
  },
  scrollHandle: function(e) {
    this.setData({
      scrollTop: e.detail.scrollTop
    });
  },
  goToTop: function() {
    this.setData({
      scrollTop: 0
    });
  },
  viewImage: function(e) {
    const id = e.currentTarget.dataset.id;
    const imgIndex = e.currentTarget.dataset.index;
    
    // 查找对应的任务项
    let todoList = wx.getStorageSync('todoList') || [];
    const todoItem = todoList.find(item => item.id === id);
    
    if (todoItem && todoItem.imageUrls && todoItem.imageUrls.length > 0) {
      wx.previewImage({
        urls: todoItem.imageUrls,
        current: todoItem.imageUrls[imgIndex]
      });
    }
  }
});