export async function onRequestPost(context) {
  try {
    const { request, env } = context;
    const data = await request.json();
    
    const { author = '匿名用户', content, time } = data;
    
    if (!content) {
      return new Response(JSON.stringify({ success: false, error: '留言内容不能为空' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    
    // 从KV获取现有留言
    let messages = [];
    const storedMessages = await env.MESSAGES.get('all');
    if (storedMessages) {
      messages = JSON.parse(storedMessages);
    }
    
    // 添加新留言
    const newMessage = {
      id: Date.now(),
      author: author,
      content: content,
      time: time || new Date().toISOString()
    };
    
    messages.push(newMessage);
    
    // 保存回KV（限制最多保存1000条留言）
    if (messages.length > 1000) {
      messages = messages.slice(-1000);
    }
    
    await env.MESSAGES.put('all', JSON.stringify(messages));
    
    return new Response(JSON.stringify({ 
      success: true, 
      message: '留言保存成功',
      id: newMessage.id
    }), {
      headers: { 'Content-Type': 'application/json' }
    });
    
  } catch (error) {
    return new Response(JSON.stringify({ 
      success: false, 
      error: '服务器错误: ' + error.message 
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}