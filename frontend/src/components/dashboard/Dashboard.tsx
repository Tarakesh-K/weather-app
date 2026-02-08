import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LocationProvider } from '@/context/DefaultLocationContext';
import { useAuth } from '@/hooks/authContext';
import { DashboardComponent } from '@/components/dashboard/DashboardComponent';

export const Dashboard = (): React.JSX.Element => {
	const { isAuthenticated } = useAuth()
	const navigate = useNavigate();

	// Protection Logic: Redirect if not authenticated
	useEffect(() => {
		if (!isAuthenticated) {
			navigate('/');
		}
	}, [isAuthenticated, navigate]);

	// While checking auth status, show a spinner or nothing
	return (
		<LocationProvider>
			<div className="max-w-[1440px] w-full mx-auto">
				<DashboardComponent />
			</div>
		</LocationProvider>
	)
};