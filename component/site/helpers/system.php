<?php
/**
 * JComments - Joomla Comment System
 *
 * @version       4.0
 * @package       JComments
 * @author        Sergey M. Litvinov (smart@joomlatune.ru) & exstreme (info@protectyoursite.ru) & Vladimir Globulopolis
 * @copyright (C) 2006-2022 by Sergey M. Litvinov (http://www.joomlatune.ru) & exstreme (https://protectyoursite.ru) & Vladimir Globulopolis (https://xn--80aeqbhthr9b.com/ru/)
 * @license       GNU/GPL: http://www.gnu.org/copyleft/gpl.html
 */

defined('_JEXEC') or die;

use Joomla\CMS\Component\ComponentHelper;
use Joomla\CMS\Factory;
use Joomla\CMS\Uri\Uri;

/**
 * JComments System Plugin Helper
 *
 * @since  3.0
 */
class JCommentsSystem
{
	/**
	 * Get the installed component version from its manifest.
	 *
	 * @return  string  Version number or empty string if the manifest cannot be read.
	 *
	 * @since   5.0.8
	 */
	public static function getVersion(): string
	{
		static $version = null;

		if ($version === null)
		{
			$file     = JPATH_ADMINISTRATOR . '/components/com_jcomments/jcomments.xml';
			$manifest = is_file($file) ? simplexml_load_file($file) : false;
			$version  = $manifest === false ? '' : trim((string) $manifest->version);
		}

		return $version;
	}

	/**
	 * Get the query string which makes browsers and CDNs reload scripts after an update.
	 *
	 * @return  string
	 *
	 * @since   5.0.8
	 */
	private static function getVersionQuery(): string
	{
		$version = self::getVersion();

		return $version === '' ? '' : '?v=' . rawurlencode($version);
	}

	public static function getCoreJS()
	{
		return Uri::root(true) . '/media/com_jcomments/js/jcomments-v4.0.js' . self::getVersionQuery();
	}

	public static function getAjaxJS()
	{
		return Uri::root(true) . '/components/com_jcomments/libraries/joomlatune/ajax.js' . self::getVersionQuery();
	}

	public static function getCSS($isRTL = false, $template = '')
	{
		$app = Factory::getApplication();

		if (empty($template))
		{
			$config   = ComponentHelper::getParams('com_jcomments');
			$template = $config->get('template');
		}

		$cssName = $isRTL ? 'style_rtl.css' : 'style.css';

		$cssPath = JPATH_SITE . '/templates/' . $app->getTemplate() . '/html/com_jcomments/' . $template . '/' . $cssName;
		$cssUrl  = Uri::root(true) . '/templates/' . $app->getTemplate() . '/html/com_jcomments/' . $template . '/' . $cssName;

		if (!is_file($cssPath))
		{
			$cssPath = JPATH_SITE . '/components/com_jcomments/tpl/' . $template . '/' . $cssName;
			$cssUrl  = Uri::root(true) . '/components/com_jcomments/tpl/' . $template . '/' . $cssName;

			if ($isRTL && !is_file($cssPath))
			{
				$cssUrl = '';
			}
		}

		return $cssUrl;
	}

	/**
	 * Get the return URL.
	 *
	 * If a "return" variable has been passed in the request
	 *
	 * @return  string	The return URL.
	 *
	 * @since   4.0
	 */
	public static function getReturnPage()
	{
		$input  = Factory::getApplication()->getInput();
		$return = $input->get('return', null, 'base64');

		if (empty($return) || !Uri::isInternal(base64_decode($return)))
		{
			return Uri::base();
		}
		else
		{
			return base64_decode($return);
		}
	}
}
