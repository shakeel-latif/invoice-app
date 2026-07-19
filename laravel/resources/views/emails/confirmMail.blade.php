<!DOCTYPE html>
<html lang="en">
<head>
    <title>Invoice Application | Verify Account</title>
    <meta charset="utf-8">
    <meta name="description" content="">
    <meta name="author" content="">
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
    <style type="text/css">
        html, body
        {
            padding: 0;
            margin: 0;
            font-size: 25px;
            letter-spacing: 1px;
            text-align: justify;
            line-height: 35px;
        }
    </style>
</head>
<body>
    <table  width="750" style="margin:0 auto;">
        <tr>
            <td style="padding:40px 10px 10px 10px;">
                 Hi, <?php echo $name?>,
                    To Verify Your account, please click blew link.
                    
                <p>Click this <a href="<?php echo $link; ?>">link</a> to verify your Account!</p>
            </td>
        </tr>
    </table>
</body>
</html>