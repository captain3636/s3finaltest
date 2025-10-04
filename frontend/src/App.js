import React, { useState } from 'react';
import { Layout, Button } from 'antd';
import { Plus } from 'lucide-react';
import TeachersGrid from './pages/TeachersGrid';
import PositionsPage from './pages/PositionsPage';

const { Header, Content } = Layout;

export default function App(){
  const [route, setRoute] = useState('teachers');
  return (
    <Layout style={{ minHeight:'100vh', background:'transparent' }}>
      <Header className="app-header">
        <div className="logo">Quản lý giáo viên</div>
        <div style={{display:'flex', gap:12, alignItems:'center'}}>
          <Button type="text" style={{color:'rgba(255,255,255,0.9)'}} onClick={()=>setRoute('teachers')}>Giáo viên</Button>
          <Button type="text" style={{color:'rgba(255,255,255,0.9)'}} onClick={()=>setRoute('positions')}>Vị trí công tác</Button>
        </div>
      </Header>
      <Content>
        <div className="container">
          {route === 'teachers' ? <TeachersGrid /> : <PositionsPage />}
        </div>
      </Content>
    </Layout>
  );
}
