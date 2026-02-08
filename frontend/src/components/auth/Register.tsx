import { registerUser } from '@/api/authApi';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const Register = () => {
	const [username, setUsername] = useState('');
	const [password, setPassword] = useState('');
	const [isRegistered, setIsRegistered] = useState(false); // Track success
	const navigate = useNavigate();

	const handleRegister = async (e: React.FormEvent) => {
		e.preventDefault();
		try {
			await registerUser({ username, password });
			setIsRegistered(true); // Show success screen
		} catch (error) {
			console.error("Registration failed", error);
			alert("Registration failed. Try a different username.");
		}
	};

	// 1. Success View
	if (isRegistered) {
		return (
			<div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
				<div className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm text-center flex flex-col gap-4">
					<h2 className="text-2xl font-bold text-green-600">Success!</h2>
					<p className="text-gray-700">
						Registered user: <span className="font-bold">{username}</span>
					</p>
					<button
						onClick={() => navigate('/dashboard')}
						className="cursor-pointer bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded-lg transition"
					>
						OK
					</button>
				</div>
			</div>
		);
	}

	// 2. Registration Form View
	return (
		<div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
			<form
				onSubmit={handleRegister}
				className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm flex flex-col gap-4"
			>
				<h2 className="text-2xl font-bold text-center mb-2">Create Account</h2>

				<input
					type="text"
					placeholder="Username"
					value={username}
					onChange={(e) => setUsername(e.target.value)}
					className="border p-2 rounded-lg focus:outline-blue-500"
					required
				/>

				<input
					type="password"
					placeholder="Password"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					className="border p-2 rounded-lg focus:outline-blue-500"
					required
				/>

				<button
					type="submit"
					className="cursor-pointer bg-green-500 hover:bg-green-600 text-white font-medium py-2 rounded-lg transition"
				>
					Register
				</button>

				<button
					type="button"
					onClick={() => navigate('/')}
					className="cursor-pointer text-sm text-gray-600 hover:text-blue-500 transition mt-2"
				>
					Already have an account? Login here
				</button>
			</form>
		</div>
	);
};