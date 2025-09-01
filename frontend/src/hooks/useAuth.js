import { useSelector, useDispatch } from 'react-redux';
import { loginUser, registerUser, logout, fetchCurrentUser } from '../store/slices/authSlice';

export const useAuth = () => {
  const dispatch = useDispatch();
  const auth = useSelector(state => state.auth);

  const login = (email, password) => dispatch(loginUser({ email, password }));
  const register = (username, email, password) => dispatch(registerUser({ username, email, password }));
  const logoutUser = () => dispatch(logout());
  const getCurrentUser = () => dispatch(fetchCurrentUser());

  return {
    ...auth,
    login,
    register,
    logout: logoutUser,
    getCurrentUser
  };
};