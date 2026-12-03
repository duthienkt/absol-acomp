<?php
require_once 'env.php';
session_start();

if ($_SERVER["REQUEST_METHOD"] === "POST") {
	$password = $_POST["password"] ?? "";
	$_SESSION["auth"] = md5($password);

	if ( $_SESSION["auth"] === md5(AUTH_PASSWORD)) {
		header("Location: /me/finder.html");
		exit;
	}
}
else {
    if (isset($_SESSION["auth"]) && $_SESSION["auth"] === md5(AUTH_PASSWORD)) {
		header("Location: /me/finder.html");
		exit;
	}
}
?>
<!doctype html>
<html lang="vi">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>Windows Login Style</title>
	<style>
		:root {
			--tone-blue: #67A2C4;
			--tone-cream: #FFEBD3;
			--tone-mint: #9BCDC1;
			--text-dark: #173340;
			--glass: rgba(255, 255, 255, 0.2);
			--glass-edge: rgba(255, 255, 255, 0.45);
			--shadow: rgba(27, 53, 66, 0.24);
		}

		* {
			box-sizing: border-box;
			margin: 0;
			padding: 0;
		}

		html,
		body {
			width: 100%;
			min-height: 100%;
			font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
			color: var(--text-dark);
			overflow: hidden;
		}

		body {
			background:
				radial-gradient(circle at 15% 20%, rgba(255, 235, 211, 0.85) 0%, rgba(255, 235, 211, 0) 48%),
				radial-gradient(circle at 80% 75%, rgba(155, 205, 193, 0.9) 0%, rgba(155, 205, 193, 0) 46%),
				linear-gradient(145deg, var(--tone-blue) 0%, #5b96b8 48%, #70adc9 100%);
			position: relative;
			display: grid;
			place-items: center;
			animation: fadeIn 700ms ease;
		}

		body::before,
		body::after {
			content: "";
			position: absolute;
			border-radius: 50%;
			filter: blur(2px);
			pointer-events: none;
		}

		body::before {
			width: 42vmax;
			height: 42vmax;
			top: -16vmax;
			right: -9vmax;
			background: rgba(255, 235, 211, 0.37);
		}

		body::after {
			width: 34vmax;
			height: 34vmax;
			bottom: -13vmax;
			left: -10vmax;
			background: rgba(155, 205, 193, 0.42);
		}

		.login-shell {
			width: min(92vw, 440px);
			position: relative;
			z-index: 2;
			display: grid;
			gap: 22px;
			justify-items: center;
		}

		.clock {
			text-align: center;
			color: #f3fbff;
			text-shadow: 0 2px 16px rgba(15, 30, 38, 0.42);
			animation: slideDown 600ms ease;
		}

		.clock .time {
			font-size: clamp(42px, 8vw, 64px);
			font-weight: 200;
			letter-spacing: 1px;
			line-height: 1;
		}

		.clock .date {
			margin-top: 8px;
			font-size: clamp(15px, 2.5vw, 20px);
			font-weight: 400;
			opacity: 0.95;
		}

		.login-card {
			width: 100%;
			background: linear-gradient(165deg, var(--glass), rgba(255, 255, 255, 0.1));
			border: 1px solid var(--glass-edge);
			border-radius: 18px;
			box-shadow: 0 20px 44px -14px var(--shadow);
			backdrop-filter: blur(14px);
			-webkit-backdrop-filter: blur(14px);
			padding: 28px 24px 26px;
			animation: riseUp 750ms cubic-bezier(0.2, 0.8, 0.2, 1);
		}

		.avatar {
			width: 88px;
			height: 88px;
			border-radius: 50%;
			margin: 0 auto 16px;
			border: 2px solid rgba(255, 255, 255, 0.62);
			background:
				radial-gradient(circle at 50% 34%, #fff6ea 0 17px, transparent 17px),
				radial-gradient(circle at 50% 95%, #fff6ea 0 35px, transparent 35px),
				linear-gradient(160deg, #7cb2cf 0%, #87c2b6 100%);
			box-shadow: 0 8px 16px rgba(12, 34, 44, 0.22);
		}

		.welcome {
			text-align: center;
			margin-bottom: 20px;
			color: #fff8ef;
			text-shadow: 0 1px 8px rgba(0, 0, 0, 0.18);
		}

		.welcome h1 {
			font-size: 26px;
			font-weight: 500;
			letter-spacing: 0.4px;
		}

		.welcome p {
			margin-top: 4px;
			font-size: 14px;
			opacity: 0.9;
		}

		.login-form {
			display: grid;
			gap: 12px;
		}

		.field {
			display: grid;
			gap: 6px;
		}

		.field label {
			font-size: 13px;
			color: #f4fffd;
			opacity: 0.95;
			padding-left: 2px;
		}

		.field input {
			width: 100%;
			border: 1px solid rgba(255, 255, 255, 0.62);
			border-radius: 9px;
			background: rgba(255, 255, 255, 0.72);
			color: var(--text-dark);
			font-size: 15px;
			padding: 11px 12px;
			outline: none;
			transition: 180ms ease;
		}

		.field input::placeholder {
			color: rgba(33, 61, 74, 0.58);
		}

		.field input:focus {
			border-color: var(--tone-mint);
			box-shadow: 0 0 0 3px rgba(155, 205, 193, 0.35);
			transform: translateY(-1px);
		}

		.login-btn {
			margin-top: 6px;
			border: 0;
			border-radius: 9px;
			padding: 11px 12px;
			font-size: 15px;
			font-weight: 600;
			color: #12313d;
			background: linear-gradient(120deg, var(--tone-cream), #ffe1bc);
			cursor: pointer;
			box-shadow: 0 8px 20px rgba(22, 47, 59, 0.2);
			transition: transform 170ms ease, filter 170ms ease;
		}

		.login-btn:hover {
			filter: brightness(1.02);
			transform: translateY(-1px);
		}

		.login-btn:active {
			transform: translateY(1px);
		}

		.helper {
			text-align: center;
			margin-top: 9px;
			color: #effcff;
			font-size: 13px;
			opacity: 0.88;
		}

		.status-bar {
			position: fixed;
			bottom: 14px;
			left: 0;
			right: 0;
			text-align: center;
			font-size: 12px;
			color: #effcff;
			opacity: 0.8;
			letter-spacing: 0.6px;
			z-index: 2;
		}

		@keyframes fadeIn {
			from { opacity: 0.4; }
			to { opacity: 1; }
		}

		@keyframes slideDown {
			from {
				opacity: 0;
				transform: translateY(-12px);
			}
			to {
				opacity: 1;
				transform: translateY(0);
			}
		}

		@keyframes riseUp {
			from {
				opacity: 0;
				transform: translateY(24px) scale(0.985);
			}
			to {
				opacity: 1;
				transform: translateY(0) scale(1);
			}
		}

		@media (max-width: 520px) {
			.login-card {
				padding: 22px 16px 18px;
				border-radius: 14px;
			}

			.avatar {
				width: 78px;
				height: 78px;
			}

			.welcome h1 {
				font-size: 23px;
			}
		}
	</style>
</head>
<body>
	<main class="login-shell">
		<section class="clock" aria-label="Thời gian hiện tại">
			<div class="time" id="time">00:00</div>
			<div class="date" id="date">Thứ Hai, 01 tháng 01</div>
		</section>

		<section class="login-card" aria-label="Đăng nhập">
			<div class="avatar" aria-hidden="true"></div>

			<div class="welcome">
				<h1>Xin chào</h1>
				<p>Đăng nhập để tiếp tục</p>
			</div>

			<form class="login-form" method="post" action="#" autocomplete="on">
				<div class="field">
					<label for="username">Tên đăng nhập</label>
					<input id="username" name="username" type="text" placeholder="Nhập tài khoản" value="admin" required>
				</div>

				<div class="field">
					<label for="password">Mật khẩu</label>
					<input id="password" name="password" type="password" placeholder="Nhập mật khẩu" required>
				</div>

				<button class="login-btn" type="submit">Đăng nhập</button>
			</form>

			<p class="helper">Quên mật khẩu? Liên hệ quản trị viên hệ thống.</p>
		</section>
	</main>

	<div class="status-bar">Bảo mật bởi hệ thống nội bộ</div>

	<script>
		(function startClock() {
			const timeElement = document.getElementById("time");
			const dateElement = document.getElementById("date");
			const weekday = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];

			function updateClock() {
				const now = new Date();
				const hh = String(now.getHours()).padStart(2, "0");
				const mm = String(now.getMinutes()).padStart(2, "0");

				timeElement.textContent = hh + ":" + mm;
				dateElement.textContent =
					weekday[now.getDay()] + ", " + String(now.getDate()).padStart(2, "0") + " tháng " + String(now.getMonth() + 1).padStart(2, "0");
			}

			updateClock();
			setInterval(updateClock, 1000);
		})();
	</script>
</body>
</html>


