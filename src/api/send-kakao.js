// 이 파일은 Node.js 환경에서 실행됩니다. (Vercel 서버)
export default async function handler(req, res) {
    // 1. POST 요청이 아니면 거부
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method Not Allowed' });
    }
  
    // 2. Vercel에 등록된 비밀 API 토큰을 가져옵니다. (매우 중요)
    const authToken = process.env.PPURIO_TOKEN;
  
    if (!authToken) {
      return res.status(500).json({ error: 'Server configuration error: Token not found' });
    }
  
    // 3. React 프론트엔드에서 전송한 데이터를 받습니다.
    const { account, templateCode, senderProfile, to, name, var1, var2 } = req.body;
  
    // 4. Ppurio API가 요구하는 최종 JSON 본문을 만듭니다.
    const apiBody = {
      account: account,
      messageType: "ALH", // 성공한 curl 값으로 고정
      senderProfile: senderProfile,
      templateCode: templateCode,
      duplicateFlag: "N",
      targetCount: 1,
      targets: [
        {
          to: to,
          name: name,
          changeWord: {
            var1: var1,
            var2: var2,
          },
        },
      ],
      isResend: "N",
      refKey: `vercel-test-${Date.now()}`,
    };
  
    // 5. curl과 동일하게 Ppurio API에 실제 요청을 보냅니다.
    try {
      const apiRes = await fetch('https://message.ppurio.com/v1/kakao', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${authToken}`, // Vercel 환경 변수 사용
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(apiBody),
      });
  
      const result = await apiRes.json();
  
      // 6. Ppurio의 응답을 React 프론트엔드로 다시 전달합니다.
      res.status(apiRes.status).json(result);
  
    } catch (error) {
      console.error('Error calling Ppurio API:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }