<?php

namespace Dashboard\service;

use dbms\DBMS;
use dbms\facade\Field;
use dbms\field\FieldDefault;
use dbms\interfaces\ISourceManager;

final class WidgetSchema
{
    public static function install(int $packageId, ?ISourceManager $schema = null): void
    {
        $schema ??= DBMS::configure()->open()->schema();
        if ($schema->sourceExists('dashboard_widget_layout')) {
            return;
        }

        $schema->define('dashboard_widget_layout')->ownedBy($packageId)
            ->field(Field::INT('admin_id')->primary())
            ->field(Field::TEXT('payload'))
            ->field(Field::INT('revision')->default(FieldDefault::integer()))
            ->field(Field::DATETIME('updated_at'))
            ->foreignKey('fk_dashboard_widget_admin', ['admin_id'], 'awt_admin', ['id'], 'CASCADE')
            ->create();
    }
}
