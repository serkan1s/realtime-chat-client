import { ReactComponent as LoginSvg } from '../assets/gif/login.svg';
import AppAuthForm from 'components/AppAuthForm/AppAuthForm';
import { fetchPostFunction } from 'utils/fetchFunctions';
import { useUserContext } from 'contexts/UserContext';
import { useNavigate } from 'react-router-dom';
import { toastError } from 'utils/toast';

import { demoMode, demoUser } from '../demo';
import { Box, Button, Typography } from '@mui/material';

const SignInPage = () => {
   const navigate = useNavigate();
   const { handleLogin } = useUserContext();

   const onSubmit = async (data, { resetForm }) => {
      try {
         const res = await fetchPostFunction('/user/login', data);

         const user = {
            id: res.id,
            username: data.username,
            token: res.token,
         };

         handleLogin(user);
         resetForm();
         navigate('/');
      } catch (error) {
         toastError(error?.response?.data?.message || 'Bir Hata Oluştu.');
      }
   };
   if (demoMode) return <Box sx={{minHeight:'100vh',display:'grid',placeContent:'center',textAlign:'center',p:3,gap:2}}><Typography variant="h4">SAPP</Typography><Typography>Local portfolio demo — no real account or live users.</Typography><Button variant="contained" onClick={() => { handleLogin(demoUser); navigate('/'); }}>Open chat demo</Button></Box>;
   return (
      <AppAuthForm
         key={1}
         SVG={LoginSvg}
         langLink={'common.signup'}
         to={'/sign-up'}
         langTitle={'common.login'}
         langQuestion={'common.dontHaveAccount'}
         onSubmit={onSubmit}
      />
   );
};

export default SignInPage;
