import React, { useState } from 'react';

// 간단한 스타일
const styles = {
  container: { padding: '20px', maxWidth: '600px', margin: 'auto', fontFamily: 'sans-serif' },
  form: { display: 'flex', flexDirection: 'column', gap: '10px' },
  input: { padding: '8px', fontSize: '14px' },
  button: { padding: '10px', background: '#007bff', color: 'white', border: 'none', cursor: 'pointer' },
  pre: { background: '#f0f0f0', padding: '15px', borderRadius: '5px', whiteSpace: 'pre-wrap' },
  error: { background: '#ffe0e0', color: 'red', padding: '15px', borderRadius: '5px' },
};

function ApiTester() {
  // 1. 폼 입력을 위한 State (curl 성공 값으로 기본값 설정)
  const [account, setAccount] = useState('hjkwun66');
  const [templateCode, setTemplateCode] = useState('ppur_2025103117143523342559205');
  const [senderProfile, setSenderProfile] = useState('@구퍼스유학');
  const [to, setTo] = useState('01085970285');
  const [name, setName] = useState('테스트');
  const [var1, setVar1] = useState('테스트항목3');
  const [var2, setVar2] = useState('테스트항목3');

  // 2. API 응답 관리를 위한 State
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);

  // 3. 폼 제출 (API 호출) 핸들러
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponse(null);
    setError(null);

    try {
      // Vercel 백엔드(/api/send-kakao)를 호출합니다.
      const res = await fetch('/api/send-kakao', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          account,
          templateCode,
          senderProfile,
          to,
          name,
          var1,
          var2,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        // API가 4xx, 5xx 에러를 반환한 경우
        throw new Error(data.description || data.error || 'API 호출에 실패했습니다.');
      }

      // 성공 응답 (code: 1000)
      setResponse(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Ppurio 알림톡 API 테스터</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <label>Account:
          <input style={styles.input} value={account} onChange={e => setAccount(e.target.value)} />
        </label>
        <label>Template Code:
          <input style={styles.input} value={templateCode} onChange={e => setTemplateCode(e.target.value)} />
        </label>
        <label>Sender Profile:
          <input style={styles.input} value={senderProfile} onChange={e => setSenderProfile(e.target.value)} />
        </label>
        <hr />
        <label>To (수신번호):
          <input style={styles.input} value={to} onChange={e => setTo(e.target.value)} />
        </label>
        <label>Name (이름):
          <input style={styles.input} value={name} onChange={e => setName(e.target.value)} />
        </label>
        <label>Var1 (치환1):
          <input style={styles.input} value={var1} onChange={e => setVar1(e.target.value)} />
        </label>
        <label>Var2 (치환2):
          <input style={styles.input} value={var2} onChange={e => setVar2(e.target.value)} />
        </label>
        <hr />
        <button typeS="submit" disabled={loading} style={styles.button}>
          {loading ? '전송 중...' : '알림톡 발송 테스트'}
        </button>
      </form>

      {/* 성공 응답 출력 */}
      {response && (
        <div style={{ marginTop: '20px' }}>
          <strong>✅ 성공:</strong>
          <pre style={styles.pre}>{JSON.stringify(response, null, 2)}</pre>
        </div>
      )}

      {/* 실패 응답 출력 */}
      {error && (
        <div style={{ marginTop: '20px' }}>
          <strong>❌ 실패:</strong>
          <pre style={styles.error}>{error}</pre>
        </div>
      )}
    </div>
  );
}

export default ApiTester;