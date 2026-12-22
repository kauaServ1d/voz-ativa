<?php
declare(strict_types=1);
require __DIR__ . '/db.php';

// Solicitações da Central de Participação (sugestões, eventos, pautas etc.).
$id = requireUserId();
$pdo = db();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $stmt = $pdo->prepare(
        "SELECT type, icon, status, message, DATE_FORMAT(created_at, '%d/%m/%Y') AS created_at
         FROM requests WHERE user_id = ? ORDER BY created_at DESC, id DESC"
    );
    $stmt->execute([$id]);
    jsonResponse(['requests' => $stmt->fetchAll()]);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $d = bodyJson();
    $type = trim((string) ($d['type'] ?? ''));
    $icon = preg_replace('/[^a-z]/', '', (string) ($d['icon'] ?? 'chat'));
    $message = trim((string) ($d['message'] ?? ''));
    if ($type === '' || $message === '' || mb_strlen($message) > 700) {
        jsonResponse(['error' => 'Preencha a solicitação (até 700 caracteres).'], 422);
    }
    $stmt = $pdo->prepare('INSERT INTO requests (user_id, type, icon, message) VALUES (?, ?, ?, ?)');
    $stmt->execute([$id, $type, $icon ?: 'chat', $message]);
    jsonResponse(['ok' => true, 'id' => (int) $pdo->lastInsertId()], 201);
}

jsonResponse(['error' => 'Método não permitido.'], 405);
