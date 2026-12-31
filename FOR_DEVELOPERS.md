# Developer's guide

- [Introduction](#introduction)
- [JComments plugin creation](#jcomments-plugin-creation)
- [How to display the comments](#how-to-display-the-comments)
- [How to display the comments quantity](#how-to-display-the-comments-quantity)
- [How to display the last comment of the object](#how-to-display-the-last-comment-of-the-object)
- [How to delete all comments of the object](#how-to-delete-all-comments-of-the-object)
- [How to delete all comments of the given component](#how-to-delete-all-comments-of-the-given-component)
- [Extra! For FW Gallery users](#for-fw-gallery-users)
- [Extra! For VirtueMart users](#for-virtuemart-users)
- [Layout overrides](#layout-overrides)

### Introduction

JComments — component that can be easily integrated with any 3rd party extensions without any efforts. You must just add several code lines to your component and write simple plugin for JComments.

The component utilizes plugins to obtain the information about commenting object (the object name and direct link). Plugins are necessary as the component has no information about commenting objects and data structure. That is why such tasks as object link creation and obtaining of its name are assigned to the extension developer.

### JComments plugin creation

The JComments plugin is a common php file that contains successor class of the base class for all plugins of JCommentsPlugin. This plugin contains two methods which are defined as:

* **getObjectTitle($id)** — This method should return title for commenting object by object's ID
* **getObjectLink($id)** — This method should return link to commenting object by object's ID.
* **getObjectOwner($id)** — This method should return ID of commenting object's owner (author).

The name of the exact class must contain two parts, the first with prefix jc_ and the second with component name for which the plugin was written. For example, if the plugin was written for the component com_mycomp the class must have the name: jc_com_mycomp.

The name of the plugin file must contain also two parts: the first one with the component name and the second part of the file name is fixed ??? .plugin.php. For example, if the plugin was written for component com_mycomp, the file name of plugin must be: `com_mycomp.plugin.php`.

After the plugin was created it must be placed in JComments plugin directory. It is planned to write the plugin installer, but in current version only manual installation is possible, i.e. it is necessary to copy the plugin file to folder /components/com_jcomments/plugins/ by FTP or some other way.

Very simple plugin (other examples you can find in plugins directory):

```php
<?php
defined('_JEXEC') or die;

use Joomla\CMS\Factory;
use Joomla\CMS\Router\Route;
use Joomla\Database\ParameterType;

class jc_com_mycomp extends JCommentsPlugin
{
	public function getObjectTitle($id)
	{
		// Data load from database by given id
		$db = Factory::getContainer()->get('DatabaseDriver');
		$query = $db->getQuery(true)
			->select($db->quoteName('title'))
			->from($db->quoteName('#__mycomp'))
			->where($db->quoteName('id') . ' = :id')
			->bind(':id', $id, ParameterType::INTEGER);

		$db->setQuery($query);

		return $db->loadResult();
	}

	public function getObjectLink($id)
	{
		// Itemid meaning of our component
		$itemid = self::getItemid('com_mycomp', 'index.php?option=com_mycomp');

		// url link creation for given object by id
		$link = Route::_('index.php?option=com_mycomp&task=view&id=' . $id . '&Itemid=' . $itemid);

		return $link;
	}

	public function getObjectOwner($id)
	{
		$db = Factory::getContainer()->get('DatabaseDriver');
		$query = $db->getQuery(true)
			->select($db->quoteName(array('created_by', 'id')))
			->from($db->quoteName('#__mycomp'))
			->where($db->quoteName('id') . ' = :id')
			->bind(':id', $id, ParameterType::INTEGER);

		$db->setQuery($query);

		return $db->loadResult();
	}
}
```

### How to display the comments

You have to include the main JComments file to display the comments somewhere and call the static method `JComments::show()`. This method uses three parameters: object's ID, component name and object's title.

```php
$comments = JPATH_SITE . '/components/com_jcomments/jcomments.php';

if (is_file($comments))
{
    require_once $comments;

	echo JComments::show($id, 'com_mycomp', $title);
}
```

Where **$id** - is commented object ID, **com_mycomp** - component name and **$title** - is the title of the current object.

### How to display the comments quantity

If you would like to display somewhere the quantity of comments for any object (for example, to display the quantity on an object's intro page), you must include the main JComments file and call static method `JComments::getCommentsCount()` through the function include/require. This method uses two parameters: object's ID and component name.

```php
$comments = JPATH_SITE . '/components/com_jcomments/jcomments.php';

if (is_file($comments))
{
    require_once $comments;

	$count = JComments::getCommentsCount($id, 'com_mycomp');

	echo $count ? ('Comments(' . $count . ')') : 'Add comment';
}
```

where **$id** - is the commented object ID and **com_mycomp** - component name. This code displays the 'Comments (5)' if you have 5 comments of given object and 'Add comments' if there are no comments.

### How to display the last comment of the object

If you would like to display the last comment of any object, you must include the main JComments file through include/require and call static method `JComments::getLastComment()`. This method uses two parameters: object's ID and component name.

```php
$comments = JPATH_SITE . '/components/com_jcomments/jcomments.php';

if (is_file($comments))
{
    require_once $comments;

	$comment = JComments::getLastComment($id, 'com_mycomp');

	echo 'User "' . $comment->name . '" wrote "' . $comment->comment . '" (' . $comment->date . ')';
}
```

where the **$id** - is the commented object ID and **com_mycomp** - component name. This code displays 'User "Administrator" wrote "This is sample comment" at "2007-02-07 16:52:53".

### How to delete all comments of the object

If you would like to delete all comments of any object, you must include the main JComments file through include/require and call static method `JComments::deleteComments()`. This method uses two parameters: object's ID and component name.

```php
$comments = JPATH_SITE . '/components/com_jcomments/jcomments.php';

if (is_file($comments))
{
    require_once $comments;

	JComments::deleteComments($id, 'com_mycomp');
}
```

where **$id** - is the commented object ID and **com_mycomp** - component name. After the method is called all comments of a given object will be deleted.

### How to delete all comments of the given component

If you would like to delete all comments of any object, you have to include the main JComments file through include/require and call static method `JComments::deleteAllComments()`. This method uses only one parameter: component name.

```php
$comments = JPATH_SITE . '/components/com_jcomments/jcomments.php';

if (is_file($comments))
{
    require_once $comments;

	JComments::deleteAllComments('com_mycomp');
}
```

After the method is called all comments of a given component will be deleted.

### For FW Gallery users

By default FW Gallery did not supported JComments. And you need to do some hacks.

1. Open file `administrator/components/com_fwgallery/views/configuration/tmpl/default.php`, search for

```php
HTMLHelper::_('select.option', 'komento', 'Komento', 'id', 'name')
```

and replace by

```php
HTMLHelper::_('select.option', 'komento', 'Komento', 'id', 'name'),
HTMLHelper::_('select.option', 'jcomments', 'JComments', 'id', 'name')
```

Go to FW Gallery settings and select Jcomments as commenting settings.

2. Open file `plugins/fwgallerytmpl/classic/item/comments.php`, search for code block

```php
} elseif ($comments_type == 'komento') {
    ...
}
```

add after `}`

```php
 elseif ($comments_type == 'jcomments') {
    require_once JPATH_ROOT . '/components/com_jcomments/jcomments.php';
    echo JComments::show($view->item->id, 'com_fwgallery');
}
```

This will display comments in item view(e.g. single file).

3. To display comments counter in gallery view, open file `plugins/fwgallerytmpl/classic/listing/file_text.php`

Search for code block

```php
if ($view->params->get('show_files_owner', 1)) {
?>
<div class="fwmg-grid-item-owner">
	<span uk-icon="user"></span> <?php echo esc_html($row->_user_name); ?>
</div>
<?php
}
```

and add after `}`

```
?>
<div class="fwmg-grid-item-comments">
	<span uk-icon="comment"></span> <?php
	require_once JPATH_ROOT . '/components/com_jcomments/jcomments.php';
	$comments = JComments::getCommentsCount($row->id, 'com_fwgallery');
	echo Joomla\CMS\Language\Text::plural('LINK_READ_COMMENTS', $comments); ?>
</div>
<?php
```

### For VirtueMart users

Copy file `components/com_virtuemart/views/productdetails/tmpl/default.php` to `templates/YOUR_TEMPATE/html/com_virtuemart/productdetails/default.php` where `YOUR_TEMPATE` is currently used template.

Open copied file and search:

```
<?php // onContentAfterDisplay event
echo $this->product->event->afterDisplayContent;
```

and add after:

```php
$comments = JPATH_ROOT . '/components/com_jcomments/jcomments.php';

if (file_exists($comments)) {
    require_once $comments;
    echo JComments::show($this->product->virtuemart_product_id, 'com_virtuemart', $this->product->product_name);
}
```

Replace `echo $this->loadTemplate('reviews');` by the `//echo $this->loadTemplate('reviews');` to disable builtin VitrueMart reviews system.

### Layout overrides

Since 5.0.8 the files from `components/com_jcomments/layouts/` can be overridden in the site template. Copy a file,
keeping its name, to `templates/<template>/html/layouts/com_jcomments/`, e.g.
`templates/cassiopeia/html/layouts/com_jcomments/comment-info.php`. Child templates also use overrides of their parent.

Template files `tpl_*.php` copied to `templates/<template>/html/com_jcomments/<jcomments template>/` before 5.0.8 still
render the original layouts. To use layout overrides from them, update the calls:

```php
echo LayoutHelper::render('comment-info', $this, '', array('component' => 'com_jcomments', 'client' => 'site'));
```

### AJAX responses and Content-Security-Policy

Since 5.0.5 AJAX responses are plain JSON and are processed without `eval`, so JComments works with a
Content-Security-Policy that does not allow `'unsafe-eval'`. The server can only call client side actions
that were registered in advance:

```php
// PHP, e.g. in a plugin event handler
$response = JCommentsFactory::getAjaxResponse();
$response->addCall('myplugin.highlight', [$commentId, 'yellow']); // arguments must be scalars or null
```

```js
// JavaScript, loaded by your plugin after the JComments scripts
jtajax.register('myplugin.highlight', function (id, color) {
    document.getElementById('comment-' + id).style.background = color;
});
```

Unknown actions are rejected. `<script>` blocks inside HTML sent via `addAssign()` are removed and never executed.
Use `jtajax.onAssign(function (element) {...})` to initialize inserted markup (JComments uses it to
initialize the comment form from the JSON stored in the form's `data-config` attribute).

`JoomlaTuneAjaxResponse::addScript()` is deprecated. It still works only if the site's CSP allows `'unsafe-eval'`.

Template overrides of `layouts/comment-form.php` made before 5.0.5 contain an inline initialization script.
Such forms still work on page load, but when the form is loaded via AJAX it is initialized without
BBCode buttons, smiles and counter. Update the override to output the `data-config` attribute on the `<form>` tag.
