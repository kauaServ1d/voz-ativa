<?php
declare(strict_types=1);
require __DIR__ . '/db.php';

// Enquetes: GET devolve os votos do usuário; POST registra um voto.
$id = requireUserId();
$pdo = db();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $stmt = $pdo->prepare(
        'SELECT v.poll_id,
                (SELECT COUNT(*) FROM poll_options o
                  WHERE o.poll_id = v.poll_id AND o.id < v.option_id) AS position
         FROM poll_votes v WHERE v.user_id = ?'
    );
    $stmt->execute([$id]);
    $votes = [];
    foreach ($stmt->fetchAll() as $row) {
        // Front usa índices começando em 0.
        $votes[(string) ((int) $row['poll_id'] - 1)] = (int) $row['position'];
    }
    jsonResponse(['votes' => $votes]);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $d = bodyJson();
    $pollId = (int) ($d['poll_id'] ?? 0);
    // Front envia a posição da opção dentro da enquete (1, 2, 3...).
    $position = max(0, (int) ($d['option_id'] ?? 0) - 1);
    $stmt = $pdo->prepare('SELECT id FROM poll_options WHERE poll_id = ? ORDER BY id LIMIT 1 OFFSET ?');
    $stmt->bindValue(1, $pollId, PDO::PARAM_INT);
    $stmt->bindValue(2, $position, PDO::PARAM_INT);
    $stmt->execute();
    $option = $stmt->fetch();
    if (!$option) {
        jsonResponse(['error' => 'Opção de enquete inválida.'], 422);
    }
    $optionId = (int) $option['id'];
    $stmt = $pdo->prepare(
        'INSERT INTO poll_votes (user_id, poll_id, option_id) VALUES (?, ?, ?)
         ON DUPLICATE KEY UPDATE option_id = VALUES(option_id)'
    );
    $stmt->execute([$id, $pollId, $optionId]);
    jsonResponse(['ok' => true]);
}

jsonResponse(['error' => 'Método não permitido.'], 405);
