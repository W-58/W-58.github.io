// 页面滚动动画：技能条加载动画
window.addEventListener('scroll', function() {
    const skillSection = document.getElementById('skill');
    const skillProgress = document.querySelectorAll('.skill-progress');
    const rect = skillSection.getBoundingClientRect();
    // 当技能模块进入视口时，触发进度条动画
    if (rect.top < window.innerHeight && rect.bottom > 0) {
        skillProgress.forEach(item => {
            item.style.width = item.style.width;
        });
    }
});

// 平滑滚动：点击导航栏跳转到对应模块
document.querySelectorAll('.nav-list a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        window.scrollTo({
            top: targetElement.offsetTop - 80, // 偏移量适配导航栏高度
            behavior: 'smooth'
        });
    });
});

// 页面加载完成后的欢迎提示
window.addEventListener('load', function() {
    console.log('简历网站加载完成！');
    // 可选：添加页面加载动画或提示
    alert('欢迎访问我的个人简历网站！');
});