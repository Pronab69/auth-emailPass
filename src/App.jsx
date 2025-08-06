import React from 'react';
import Nav from '../component/Nav';
import { Outlet } from 'react-router';

const App = () => {
  return (
    <div>
<Nav/>
<Outlet/>
    </div>
  );
};

export default App;