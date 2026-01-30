export async function onRequestGet(context) {
  try {
    const { env } = context;
    
    // 从KV获取留言
    const storedMessages = await env.MESSAGES.get('all');
    let messages = [];
    
    if (storedMessages) {
      messages = JSON.parse(storedMessages);
    }
    
    return new Response(JSON.stringify({ 
      success: true, 
      messages: messages,
      count: messages.length
    }), {
      headers: { 
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache'
      }
    });
    
  } catch (error) {
    return new Response(JSON.stringify({ 
      success: false, 
      error: '获取留言失败: ' + error.message 
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}